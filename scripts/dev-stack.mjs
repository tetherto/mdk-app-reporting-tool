#!/usr/bin/env node
// The local dev stack: the mock site's devices and legacy workers
// (dev/mock-site/devices.js) next to `mdk run --dir dev` (Kernel, Gateway on
// :3847, the miner and market workers, and this app). Ctrl+C stops both.
// `--edge-cases` or `--short-history` runs that stack (dev/mock-site/stacks.js).
import { join } from "node:path";
import { DEV, mdkBin, runTogether, selectedStack, step } from "./lib.mjs";

const stack = selectedStack();
step(`Starting the mock site devices and the dev stack (mdk run --dir ${join("dev", stack.dir)})`);
runTogether([
  ["node", [join(DEV, "mock-site", "devices.js"), ...stack.args]],
  [mdkBin(), ["run", "--dir", join(DEV, stack.dir)]],
]);
