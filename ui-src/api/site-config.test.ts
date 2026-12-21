import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { siteNotConfiguredSchema, siteResponseSchema } from "./contract";
import { exportOf, isRecord, repoRoot } from "./plugin-module";

// Installing the app does not write its site config, so an app with none has to
// run anyway: `mdk run` stops the whole stack when an app's main throws, which
// took down the operator's own workers and apps too.

const loadConfigOrProblem = exportOf("plugin/lib/site-config.js", "loadConfigOrProblem");
const setContext = exportOf("plugin/lib/context.js", "set");
const siteController = exportOf("plugin/controllers/site.js");
const operationsController = exportOf("plugin/controllers/operations.js");

const PATHS = { siteConfig: "./config/site.json", catalogue: "./config/hardware-catalogue.json" };

/** `{ config, problem }` as the plugin returns it, narrowed for the assertions. */
const load = (appConfig: Record<string, unknown>, cwd: string) => {
  const out = loadConfigOrProblem(appConfig, cwd);
  if (!isRecord(out)) throw new Error("loadConfigOrProblem returned no result");
  return { config: out.config, problem: isRecord(out.problem) ? out.problem : null };
};

/** What a controller threw, as the Gateway reads it. */
const thrownBy = async (call: () => unknown): Promise<[string, unknown]> => {
  try {
    await Promise.resolve(call());
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return [message.split(":")[0] ?? "", isRecord(err) ? err.statusCode : undefined];
  }
  throw new Error("expected a throw");
};

let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "reporting-site-config-"));
});

afterAll(() => {
  rmSync(dir, { recursive: true, force: true });
});

afterEach(() => {
  setContext({ config: null, store: null, collector: null, problem: null });
});

describe("a project without a site config", () => {
  it("reports the problem instead of throwing, with both files resolved", () => {
    const { config, problem } = load(PATHS, dir);

    expect(config).toBeNull();
    expect(problem?.code).toBe("ERR_CONFIG_MISSING");
    expect(problem?.message).toContain(join(dir, "config", "site.json"));
    expect(problem?.siteConfig).toBe(join(dir, "config", "site.json"));
    expect(problem?.catalogue).toBe(join(dir, "config", "hardware-catalogue.json"));
  });

  it("reports a malformed file as ERR_CONFIG_INVALID", () => {
    const broken = mkdtempSync(join(dir, "broken-"));
    writeFileSync(join(broken, "site.json"), "{ not json");

    const { problem } = load({ siteConfig: "./site.json", catalogue: "./nope.json" }, broken);

    expect(problem?.code).toBe("ERR_CONFIG_INVALID");
  });

  it("names no file when the app config points at none", () => {
    const { problem } = load({}, dir);

    expect(problem?.code).toBe("ERR_CONFIG_INVALID");
    expect(problem?.siteConfig).toBeNull();
    expect(problem?.catalogue).toBeNull();
  });

  it("answers the site route with the files to write", async () => {
    const { problem } = load(PATHS, dir);
    setContext({ problem });

    const answer = siteNotConfiguredSchema.parse(await siteController({}));

    expect(answer.configured).toBe(false);
    expect(answer.problem.siteConfig).toBe(join(dir, "config", "site.json"));
    // The pages parse the two shapes as one union.
    expect(siteResponseSchema.parse(answer).configured).toBe(false);
  });

  it("answers every report with ERR_APP_NOT_CONFIGURED, not ERR_APP_NOT_READY", async () => {
    const { problem } = load(PATHS, dir);
    setContext({ problem });

    expect(await thrownBy(() => operationsController({ query: {} }))).toEqual([
      "ERR_APP_NOT_CONFIGURED",
      503,
    ]);
  });
});

describe("a site config with nothing wired yet", () => {
  it("loads the starter files the package ships", () => {
    const { config, problem } = load(
      { siteConfig: "./site.json", catalogue: "./hardware-catalogue.json" },
      join(repoRoot, "config.example"),
    );

    expect(problem).toBeNull();
    expect(isRecord(config) ? config.miningUnits : null).toEqual([]);
  });

  it("takes a site config with no miningUnits key at all", () => {
    const empty = mkdtempSync(join(dir, "empty-"));
    writeFileSync(join(empty, "site.json"), JSON.stringify({ site: { name: "My site" } }));
    writeFileSync(join(empty, "catalogue.json"), JSON.stringify({ models: [] }));

    const { config, problem } = load(
      { siteConfig: "./site.json", catalogue: "./catalogue.json" },
      empty,
    );

    expect(problem).toBeNull();
    expect(isRecord(config) ? config.miningUnits : null).toEqual([]);
  });

  it("still refuses a miningUnits that is not a list", () => {
    const bad = mkdtempSync(join(dir, "bad-units-"));
    writeFileSync(
      join(bad, "site.json"),
      JSON.stringify({ site: { name: "My site" }, miningUnits: "mu-1" }),
    );
    writeFileSync(join(bad, "catalogue.json"), JSON.stringify({ models: [] }));

    const { problem } = load({ siteConfig: "./site.json", catalogue: "./catalogue.json" }, bad);

    expect(problem?.code).toBe("ERR_CONFIG_INVALID");
    expect(problem?.message).toContain("miningUnits must be a list");
  });
});
