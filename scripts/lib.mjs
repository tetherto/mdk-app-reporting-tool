// Shared by the setup and dev scripts: where the repo, the MDK CLI and the dev
// stack are, and how to run a command.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DEV = join(ROOT, "dev");
// MDK built from a GitHub branch, for a release not on npm yet
// (scripts/vendor-mdk.mjs). Absent when MDK comes from npm.
export const VENDOR = join(ROOT, "vendor", "mdk");

/** What vendor/mdk/ was built from (its SOURCE.json), or null when MDK comes from npm. */
export function vendoredMdk() {
  const file = join(VENDOR, "SOURCE.json");
  if (!existsSync(file)) return null;
  const source = JSON.parse(readFileSync(file, "utf8"));
  const missing = ["repo", "ref", "commit"].filter(
    (key) => typeof source[key] !== "string" || source[key] === "",
  );
  const { packages } = source;
  if (
    typeof packages !== "object" ||
    packages === null ||
    !Object.values(packages).every((file) => typeof file === "string")
  )
    missing.push("packages");
  if (missing.length)
    throw new Error(`ERR_VENDOR_SOURCE_INVALID: ${file} has no valid ${missing.join(", ")}`);
  return source;
}
// MDK's SATEC meter worker, which isn't on npm: the files it needs from the
// MDK release the CLI is at (scripts/setup.mjs fetches them).
export const SATEC = join(DEV, ".mdk-satec");

export const mdkBin = () => join(ROOT, "node_modules", ".bin", "mdk");

/** Runs a command, inheriting stdio; resolves on exit 0. */
export function run(cmd, args, opts = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", cwd: ROOT, ...opts });
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0
        ? resolvePromise()
        : reject(new Error(`${cmd} ${args.join(" ")} exited with ${code}`)),
    );
  });
}

/**
 * Runs long-lived commands together until one exits or Ctrl+C; then stops the
 * rest. Each entry is [cmd, args, opts].
 */
export function runTogether(commands) {
  const children = commands.map(([cmd, args, opts = {}]) =>
    spawn(cmd, args, { stdio: "inherit", cwd: ROOT, ...opts }),
  );
  let stopping = false;
  const stop = (code) => {
    if (stopping) return;
    stopping = true;
    for (const c of children) if (c.exitCode === null) c.kill("SIGINT");
    setTimeout(() => process.exit(code), 5000).unref();
  };
  for (const c of children) c.on("exit", (code) => stop(code ?? 0));
  process.on("SIGINT", () => stop(0));
  process.on("SIGTERM", () => stop(0));
}

export const step = (msg) => console.log(`\n▸ ${msg}`);

/**
 * The dev stack this command's flags pick (dev/mock-site/stacks.js), with
 * `args`, the flag to hand on, and `rest`, the arguments other than it.
 */
export function selectedStack(argv = process.argv.slice(2)) {
  const { stackFromArgs } = createRequire(import.meta.url)("../dev/mock-site/stacks.js");
  const stack = stackFromArgs(argv);
  return {
    ...stack,
    args: stack.flag === null ? [] : [stack.flag],
    rest: argv.filter((a) => a !== stack.flag),
  };
}
