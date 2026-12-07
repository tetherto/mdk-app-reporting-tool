#!/usr/bin/env node
// A dashboard user in the dev stack's Kernel, in the `viewers` and
// `cost-editors` groups: `npm run dev:user -- <name>`. Each stack keeps its own
// users, so with `--edge-cases` or `--short-history` the user goes into that
// stack's Kernel. Other arguments go to `mdk user add` (`--password-stdin`, say).
import { join } from "node:path";
import { DEV, mdkBin, run, selectedStack } from "./lib.mjs";

const stack = selectedStack();
await run(mdkBin(), [
  "user",
  "add",
  "--dir",
  join(DEV, stack.dir),
  "--group",
  "viewers",
  "--group",
  "cost-editors",
  ...stack.rest,
]).catch(() => {
  // mdk has printed why.
  process.exitCode = 1;
});
