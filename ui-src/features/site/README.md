# Site

Loads the site once and holds every page back until it is known: its names, timezone, mining units, miner models, which data sources are wired, and the history's extent.

An operator installs the app before writing its site config, so "loaded" and "configured" are two different things: `/site` answers either the site or why there is none, and the gate holds the pages back for both.

- [use-site.ts](use-site.ts): `useSite()`, the `/site` route as a view, parsed with `siteResponseSchema` (the site, or the setup problem).
- [site-gate.tsx](site-gate.tsx): the site's gate, from MDK's `createQueryGate`. `SiteGate` shows a loader or an error until the site is loaded, then the setup notice while it is unconfigured, then its children. `useSiteInfo()` reads the site inside it, and only ever a configured one. `withSite(Page)` wraps a page in the gate, as [index.tsx](../../index.tsx) does for every page.
- [site-setup-notice.tsx](site-setup-notice.tsx): what a page shows instead of itself when nobody has written a site config — the files to write, the `ERR_CONFIG_*` line, and a link to the README. The Home panel reuses it at `size="inline"`.

**Reuse:** this pattern suits any app whose pages all need the same config first, such as a timezone or units — and any app whose config is files the operator writes, which installing it cannot create. Replace `siteResponseSchema` and the route with your own. The query is cached, so moving between pages doesn't reload it.
