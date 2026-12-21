"use strict";

// What main sets up and the controllers read: the config, the store and the
// collector. The runtime runs main before it serves, so a request never finds
// this empty unless main failed.
//
// `problem` is the exception: main sets it instead of the rest when the site
// config is missing or malformed. The app still serves — the site route says
// which files to write, every other route answers ERR_APP_NOT_CONFIGURED.
const ctx = { config: null, store: null, collector: null, problem: null };

module.exports = {
  set(values) {
    Object.assign(ctx, values);
  },
  /** The config problem main hit (see lib/site-config.js), or null. */
  problem() {
    return ctx.problem;
  },
  get() {
    if (ctx.problem) {
      const err = new Error(`ERR_APP_NOT_CONFIGURED: ${ctx.problem.message}`);
      err.statusCode = 503;
      throw err;
    }
    if (!ctx.store) {
      const err = new Error("ERR_APP_NOT_READY");
      err.statusCode = 503;
      throw err;
    }
    return ctx;
  },
};
