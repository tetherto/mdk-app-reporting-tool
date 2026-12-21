# Site figures

The card this app adds to the dashboard's Home: the site's average hashrate, power and efficiency over the last 24 hours, linking to the reports.

- [use-site-figures.ts](use-site-figures.ts): the [operations](../operations/README.md) report for a 24-hour window that moves forward every minute (MDK's `useNow`).
- [site-figures-shape.ts](site-figures-shape.ts): three formatted figures.
- [site-figures-home-panel.tsx](site-figures-home-panel.tsx): `SingleStatCard`s, with the devkit's `Loader` and `ErrorCard`. [index.tsx](../../index.tsx) registers it in `MDK_APP_PANEL_SLOT.HOME`. Home is the dashboard's page, so the panel is outside the [site gate](../site/README.md) and reads the site itself: without a site config the report answers 503, which is a setup notice rather than an error.

**Reuse:** the smallest feature here, and the example to follow for a Home panel.
