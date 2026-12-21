"use strict";

// The app's background logic, run once before the routes serve: open the
// store, backfill the mock site's history when configured, start the collector.
//
// Without a site config it does none of that and returns: an app that threw
// here would take `mdk run` down with it, and with it every other app and
// worker in the stack. See lib/context.js.

const path = require("path");
const context = require("./lib/context");
const { loadConfigOrProblem } = require("./lib/site-config");
const { openStore } = require("./lib/store");
const { createCollector } = require("./lib/collector");

/** The starter files the package ships, to copy and fill in. */
const EXAMPLE_DIR = path.join(__dirname, "..", "config.example");

/** The warning `mdk run` prints for an app nobody has given a site config yet. */
function describeProblem(problem) {
  const files = [problem.siteConfig, problem.catalogue].filter((p) => p !== null);
  if (files.length === 0)
    return `${problem.message}\nSet \`siteConfig\` and \`catalogue\` in this app's \`config\` block in mdk.yaml.`;
  const start =
    problem.code === "ERR_CONFIG_MISSING"
      ? `Start from the files this package ships: cp ${path.join(EXAMPLE_DIR, "*.json")} ` +
        `${path.dirname(files[0])}/`
      : "Fix the file it names";
  return (
    `${problem.message}\n` +
    `The app reads ${files.join(" and ")}. ${start}, then fill in your site ` +
    '(the app\'s README, "Run it on a real site").\n' +
    "Until then the app serves its pages, which say the same, and its reports answer 503."
  );
}

module.exports = async function main(appConfig, { logger }) {
  const { config, problem } = loadConfigOrProblem(appConfig);
  if (problem) {
    logger.warn("reporting-tool-lite has no site config: %s", describeProblem(problem));
    context.set({ problem });
    return;
  }

  const store = openStore(appConfig.dataDir, { timezone: config.site.timezone });

  if (config.seed) {
    // Mock site only. The seed fills the store up to now from the simulation,
    // so every period has data on first run and after a restart.
    const started = Date.now();
    const { seed } = require(config.seed);
    const done = await seed({ store, config });
    logger.info("seeded mock history (%s) in %d ms", JSON.stringify(done), Date.now() - started);
  }

  const client = require("./lib/client");
  const collector = createCollector({ client, store, config, logger });
  context.set({ config, store, collector });
  collector.start();

  // The runtime has no stop hook: close the store cleanly when the process
  // exits. Both calls are synchronous, as an exit listener needs; a signal
  // listener would instead cancel the runtime's default exit on that signal.
  // The Kernel client is the runtime's (lib/client.js), which closes it.
  process.once("exit", () => {
    collector.stop();
    store.close();
  });
};
