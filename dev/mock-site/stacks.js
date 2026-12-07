"use strict";

// The dev stacks: generate.mjs writes each one's mdk.yaml, the start scripts
// pick one by its flag, and devices.js registers the meter worker in its
// state dir. `dir` is under dev/.

const STACKS = [
  {
    preset: "default",
    flag: null,
    dir: ".",
    name: "reporting-tool-lite",
    siteConfig: "site.json",
    seed: "seed.js",
  },
  {
    preset: "edge-cases",
    flag: "--edge-cases",
    dir: "edge",
    name: "reporting-tool-lite-edge-cases",
    siteConfig: "site.edge.json",
    seed: "seed-edge-cases.js",
  },
  {
    preset: "short-history",
    flag: "--short-history",
    dir: "short",
    name: "reporting-tool-lite-short-history",
    siteConfig: "site.json",
    seed: "seed.js",
    historyDays: 3,
  },
];

/** The stack a command line names with its flag; the mock site without one. */
function stackFromArgs(args) {
  const named = STACKS.filter((s) => s.flag !== null && args.includes(s.flag));
  if (named.length > 1)
    throw new Error(`ERR_STACK_FLAGS: pick one of ${named.map((s) => s.flag).join(", ")}`);
  return named[0] ?? STACKS[0];
}

module.exports = { STACKS, stackFromArgs };
