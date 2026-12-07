#!/usr/bin/env node
// Installs this repo's packages and what the dev stack needs, and builds ui/
// and the local dashboard. MDK comes from npm (@tetherto/mdk-*, the version
// package.json pins: the CLI, the Kernel, the Gateway and the UI packages),
// except:
//
//   dev/.mdk-satec/   MDK's SATEC meter worker, which isn't on npm: its files
//                     (and the MDK core files it requires by relative path) from
//                     the github.com/tetherto/mdk release tag that matches the
//                     installed CLI.
//
// It installs:
//   node_modules/     the mdk CLI
//   dev/              the mock site's public workers and this app (file:..),
//                     so `mdk run --dir dev` resolves them by package name
//   ui-src/           the MDK UI packages and tooling
// and builds ui/ and the local dashboard (dev/apps/dashboard, from
// `mdk create dashboard`).
//
// When MDK is vendored (vendor/mdk/, from scripts/vendor-mdk.mjs, for a release
// not on npm yet), the packages come from its tarballs, and the SATEC worker and
// the dashboard template from its archives instead of the public release tag.
//
// It records the MDK it set up (node_modules/.mdk-setup: the CLI version, and
// the vendored commit) once a run has finished. When that has moved, or no run
// has recorded one, it sets up the SATEC worker and creates the dashboard
// again, instead of trusting what an older MDK left behind. A run that fails
// records nothing, so the next one retries.
//
// Under CI the SATEC worker, the local dashboard and ui/ are not set up: no job
// runs the stack, and the jobs that need ui/ build it themselves.
//
// Set NPM to wrap npm (e.g. NPM="sfw npm") if your environment requires it.
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { DEV, ROOT, SATEC, VENDOR, mdkBin, run, step, vendoredMdk } from "./lib.mjs";

const [npm, ...npmPre] = (process.env.NPM || "npm").split(" ");
const npmRun = (args, opts) => run(npm, [...npmPre, ...args], opts);
const quiet = ["--no-audit", "--no-fund"];
const ci = Boolean(process.env.CI);

const readText = (file) => {
  try {
    return readFileSync(file, "utf8").trim();
  } catch {
    return null;
  }
};

// --- npm ---------------------------------------------------------------------

// A re-vendored MDK keeps its tarballs' file names, so `npm install` sees the
// `file:` specs unchanged and keeps the packages it extracted before. When the
// vendored commit moved since the last finished run, install from the
// lockfiles instead (`npm ci` replaces node_modules).
const SETUP_MARKER = join(ROOT, "node_modules", ".mdk-setup");
const vendored = vendoredMdk();
const vendorMoved =
  vendored !== null && !readText(SETUP_MARKER)?.endsWith(` ${vendored.repo}@${vendored.commit}`);
const install = ci || vendorMoved ? "ci" : "install";

step("Installing the mdk CLI, the dev stack and the app UI (ui-src)");
await npmRun([install, ...quiet]);
await npmRun(["--prefix", "dev", install, ...quiet]);
await npmRun(["--prefix", "ui-src", install, ...quiet]);

// What this run sets up, against what the last finished run recorded.
const mdkVersion = JSON.parse(
  readFileSync(join(ROOT, "node_modules", "@tetherto", "mdk-cli", "package.json"), "utf8"),
).version;
const mdkSetup = vendored ? `${mdkVersion} ${vendored.repo}@${vendored.commit}` : mdkVersion;
const moved = readText(SETUP_MARKER) !== mdkSetup;

// --- the SATEC worker, from the release tag ----------------------------------

// The paths of the release the SATEC worker loads: its own, the mock base
// classes its mock extends, and the MDK core packages it requires by relative
// path, with the monorepo's root package.json and lockfile to install them.
const SATEC_PATHS = [
  "package.json",
  "package-lock.json",
  "backend/core",
  "backend/workers/mock",
  "backend/workers/power-meter/satec",
];
if (!ci && (moved || !existsSync(join(SATEC, "node_modules")))) {
  rmSync(SATEC, { recursive: true, force: true });
  mkdirSync(SATEC, { recursive: true });
  if (vendored) {
    step(`Unpacking MDK's SATEC worker from vendor/mdk (${vendored.ref})`);
    execFileSync("tar", [
      "-xzf",
      join(VENDOR, "mdk-satec.tgz"),
      "-C",
      SATEC,
      "--strip-components",
      "1",
    ]);
  } else {
    const tag = `v${mdkVersion}`;
    step(`Fetching MDK's SATEC worker from tetherto/mdk ${tag}`);
    const res = await fetch(`https://codeload.github.com/tetherto/mdk/tar.gz/refs/tags/${tag}`);
    if (!res.ok) throw new Error(`fetching tetherto/mdk ${tag} failed: HTTP ${res.status}`);
    const tmp = mkdtempSync(join(tmpdir(), "mdk-satec-"));
    const archive = join(tmp, "mdk.tar.gz");
    writeFileSync(archive, Buffer.from(await res.arrayBuffer()));
    const top = `mdk-${mdkVersion}`;
    execFileSync("tar", [
      "-xzf",
      archive,
      "-C",
      SATEC,
      "--strip-components",
      "1",
      ...SATEC_PATHS.map((p) => `${top}/${p}`),
    ]);
    rmSync(tmp, { recursive: true, force: true });
  }
  // With dev dependencies: the SATEC mock's Modbus server (modbus-stream) is one.
  await npmRun(
    [
      "install",
      "-w",
      "@tetherto/mdk-worker-satec",
      "-w",
      "@tetherto/mdk-core",
      "-w",
      "@tetherto/mdk-worker",
      "--ignore-scripts",
      ...quiet,
    ],
    { cwd: SATEC },
  );
}

if (ci) {
  console.log(`\n✔ Setup done (${ROOT}).`);
  process.exit(0);
}
await npmRun(["run", "build:ui"]);

// --- the local dashboard -----------------------------------------------------

// Created from the shell of the CLI's release: a new CLI may have changed it,
// so it is created again when the version moves.
const DASHBOARD = join(DEV, "apps", "dashboard");
const dashboardInstalled = () => existsSync(join(DASHBOARD, "node_modules", ".bin", "vite"));
if (moved || !dashboardInstalled()) {
  step("Creating the local MDK dashboard (dev/apps/dashboard)");
  if (vendored) scaffoldVendoredDashboard(vendored);
  else {
    // From scratch: `--force` writes over the files but keeps node_modules and
    // the lockfile, and npm keeps an installed package whose version still
    // matches, so a re-vendored or published build of the same version would
    // never replace it.
    rmSync(DASHBOARD, { recursive: true, force: true });
    await run(mdkBin(), ["create", "dashboard", "--dir", DEV, "--force"]);
  }
}
// `mdk create dashboard` retries its install with --legacy-peer-deps past
// npm 11's peer-resolution crash, and fails when that fails too.
if (!dashboardInstalled())
  throw new Error(`ERR_DASHBOARD_NOT_INSTALLED: ${DASHBOARD} has no Vite after it was created`);
// Recorded last: a run that failed on the way leaves the old record, and the
// next run fetches and creates again.
writeFileSync(SETUP_MARKER, `${mdkSetup}\n`);

console.log(
  `\n✔ Setup done (${ROOT}). Next: npm start, or npm run dev:stack + npm run dev:dashboard`,
);

/**
 * `mdk create dashboard` for vendored MDK. A CLI outside the MDK monorepo
 * fetches the template from the public `tetherto/mdk` release tag and pins the
 * UI packages to that version on npm, and neither exists before the release is
 * published. So this does what the CLI's scaffold does (packages/cli/src/lib/
 * dashboard.ts, `finalizeShell`), from the vendored template: the dashboard's
 * name, `.env` signing in with a password against this stack's Gateway, and the
 * MDK UI packages from the vendored tarballs (dependencies and overrides). It
 * skips rewriting the template docs' links into the MDK repo. Installed below.
 *
 * It drifts from `finalizeShell` as soon as the scaffold gains or renames an
 * env key, and nothing here would notice. Would remove it: `mdk create
 * dashboard --template <tarball>` upstream (docs/mdk-friction.md).
 */
function scaffoldVendoredDashboard(source) {
  const name = "reporting-tool-lite-dashboard";
  const gateway = /gateway:\s*\{\s*port:\s*(\d+)/.exec(readFileSync(join(DEV, "mdk.yaml"), "utf8"));
  if (!gateway) throw new Error("ERR_GATEWAY_PORT_MISSING: dev/mdk.yaml has no gateway port");
  const gatewayUrl = `http://localhost:${gateway[1]}`;

  rmSync(DASHBOARD, { recursive: true, force: true });
  mkdirSync(DASHBOARD, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    join(VENDOR, "mdk-ui-shell-template.tgz"),
    "-C",
    DASHBOARD,
    "--strip-components",
    "3",
  ]);
  rmSync(join(DASHBOARD, "package-lock.json"), { force: true });

  const envFile = join(DASHBOARD, ".env");
  copyFileSync(join(DASHBOARD, ".env.example"), envFile);
  let env = readFileSync(envFile, "utf8");
  for (const [key, value] of Object.entries({
    VITE_GATEWAY_URL: gatewayUrl,
    VITE_OAUTH_BASE_URL: gatewayUrl,
    VITE_AUTH_MODE: "password",
    VITE_AUTH_BYPASS: "false",
  })) {
    const line = `${key}=${value}`;
    const re = new RegExp(`^${key}=.*$`, "m");
    env = re.test(env) ? env.replace(re, line) : `${env.replace(/\n?$/, "\n")}${line}\n`;
  }
  writeFileSync(envFile, env);

  const pkgFile = join(DASHBOARD, "package.json");
  const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
  pkg.name = name;
  const tarball = (file) => `file:${relative(DASHBOARD, join(VENDOR, file)).split(sep).join("/")}`;
  const { packages } = source;
  for (const dep of Object.keys(pkg.dependencies)) {
    if (!dep.startsWith("@tetherto/mdk-")) continue;
    if (!(dep in packages))
      throw new Error(`ERR_VENDOR_PACKAGE_MISSING: ${dep} isn't in vendor/mdk`);
    pkg.dependencies[dep] = tarball(packages[dep]);
  }
  pkg.overrides = {
    ...pkg.overrides,
    ...Object.fromEntries(Object.entries(packages).map(([dep, file]) => [dep, tarball(file)])),
  };
  writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);

  const constants = join(DASHBOARD, "src", "constants", "env.ts");
  if (existsSync(constants)) {
    const content = readFileSync(constants, "utf8");
    writeFileSync(
      constants,
      content.replace(
        /(export const APP_NAME\s*=\s*)(['"]).*?\2/,
        (_match, prefix) => `${prefix}${JSON.stringify(name)}`,
      ),
    );
  }

  const installDashboard = (extra) =>
    execFileSync(npm, [...npmPre, "install", ...extra, ...quiet], {
      cwd: DASHBOARD,
      stdio: "inherit",
    });
  try {
    installDashboard([]);
  } catch {
    // npm 11's peer-resolution crash, which the CLI retries past too (docs/mdk-friction.md).
    installDashboard(["--legacy-peer-deps"]);
  }
}
