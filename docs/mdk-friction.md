# MDK friction log

Where building on MDK (`@tetherto/mdk-*` 1.0.0, from npm) needed a workaround, and what would remove it. Each entry names the workaround in this repo.

## Packaging

- **An unpublished MDK release can't be installed.** A `file:` link or a GitHub spec can't take a package out of the monorepo, and every MDK package pins its siblings, so the CLI alone needs ten of them. A standalone CLI can't scaffold the dashboard either: it fetches the template from the public `tetherto/mdk` tag, which doesn't exist before the release.
  - Workaround: `npm run mdk:vendor` (`scripts/vendor-mdk.mjs`) commits `npm pack` tarballs of the release, the SATEC worker and the dashboard template to `vendor/mdk/`, and `npm run setup` scaffolds the dashboard from the vendored template. Its `scaffoldVendoredDashboard` re-implements the CLI's `finalizeShell`, so it drifts when the scaffold changes, and retries its install with `--legacy-peer-deps` past npm 11's `Cannot read properties of null (reading 'edgesOut')` crash.
  - Would remove it: `mdk create dashboard --template <tarball>`.
- **SATEC isn't published.** MDK's power-meter workers are only in the monorepo, and SATEC requires MDK core files by relative path.
  - Workaround: `npm run setup` downloads the `tetherto/mdk` release tag that matches the installed CLI, and extracts SATEC with the core packages it requires into `dev/.mdk-satec/`, and installs their dependencies (with dev dependencies: its mock's Modbus server is one). While MDK is vendored (`vendor/mdk/`), it takes `vendor/mdk/mdk-satec.tgz` instead.
  - Would remove it: `@tetherto/mdk-worker-satec` on npm, or a v2 port.

## Workers

- **`mdk run` can't host SATEC.** Up to 0.13 it was a boot.js worker (`startSatecWorker`), and `mdk run` only hosts contract-first plugins. 0.14 ports it to a contract-first plugin (`mdk-contract.json` + `src/`) and drops `startSatecWorker`, but it still isn't on npm, so `mdk.yaml` can't name its package.
  - Workaround: `dev/mock-site/devices.js` hosts SATEC on `WorkerRuntimeV2` from `dev/.mdk-satec` and publishes its key to `dev/.mdk/keys`. The pool runs on the public contract-first Ocean worker, which `mdk run` hosts.
  - The port gives the worker a new identity, and the Kernel keeps the name bound to the old key ("the Kernel refused worker \"meters\""): after moving to 0.14, stop the stack, move `dev/.mdk/kernel` aside and add the dev users again.
  - A worker hosted outside `mdk run` doesn't get the stack's `spec.network.dht`: it joins the public DHT unless told otherwise, so with the stack on a private bootstrap its devices never register. `devices.js` passes `bootstrap` and `dhtHost` from fleet.json's `dht`, the same block the generator writes to `spec.network.dht`. 0.14 adds `dhtFromProject(projectDir)` to `@tetherto/mdk-core`, reading what the Kernel's process writes to `.mdk/network.json`; `devices.js` still reads fleet.json, because it starts alongside the Kernel, before that file exists.
  - Fixed upstream in part: 0.14's `mdk run` hosts any contract-first worker under `spec.workers`, but only one it can resolve as an installed package. A `file:` dependency on `dev/.mdk-satec` would break `npm ci` in CI, which doesn't fetch SATEC.
  - Would remove it: SATEC on npm, so `mdk run` hosts it.
- **Public miner workers can't use `config.mock: true`.** `antminer-mdk-worker` and `whatsminer-mdk-worker` ship their mocks as `mock/cgi-server.js` and `mock/api-v3-server.js`, but `mdk run` looks for `mock/server.js`.
  - Fixed upstream: 0.14's `config.mock` also takes the path of a mock module file.
  - Workaround, still needed: `devices.js` starts the mocks itself. It would anyway for `sealminer-mdk-worker`, whose mock is at the name `mdk run` expects: a mock the Kernel starts answers with canned data, and the mock site needs every device driven by the simulation.
- **MDK's Canaan Avalon worker can't be installed.** `@tetherto/mdk-worker-avalon` is `private` and unpublished, and MDK's own [Run an Avalon Worker](https://github.com/tetherto/mdk-prv/blob/release/0.14.0/docs/guides/miners/run-avalon-worker.md) guide says the package "resolves only through the workspace of an MDK repository clone after `npm install` at its root: keep the project or script inside that clone". An app in its own repo can't, so the scope's fourth manufacturer has no worker to run on.
  - Workaround: none that keeps the app outside the MDK repo. Mining Unit 4 doubles the Antminer model, so the mock site has three manufacturers, not four.
  - Would remove it: the Avalon worker on npm, as the public vendor workers are on GitHub.
- **1.0 warns about every worker that doesn't fill its telemetry store.** `mdk run` warns "stores no telemetry" for each worker with no `telemetryPollIntervalMs` in its contract or `mdk.yaml` entry. The public vendor workers set none, and the app reads each worker's `list` (its snaps), not `snapshot` or `aggregate`, so turning polling on would start a second sweep of every device for data nothing reads (MDK's README: the two pollers "do not share data").
  - Workaround: the generator writes `telemetryPollIntervalMs: null` on every worker entry, which tells `mdk run` polling is off on purpose.
  - Would remove it: moving the collector's sample read from `list` to `snapshot` once the vendor workers' contracts set a poll interval. Then the app could drop `liveFallback` too.
- **1.0 deprecates a device's `info` block (`MDK-DEP-0006`).** `devices.js` labelled each SATEC meter with `info: { serialNum }`, and the runtime logs a deprecation warning when any device carries one.
  - Done: `devices.js` passes `metadataSchema: { serialNum }` and each meter's `metadata` instead. Nothing in the app reads the label.
- **The Ocean worker keeps only what it fetched since it started.** The public worker's `transactions` channel answers from memory, and it only fetches the previous day's earnings, so it has no history before it started and loses it on restart.
  - Workaround: none in the app (the collector stores every payout it pulls). On the mock site `seed.js` writes the whole history's payouts into the store, as the collector stores the pool's (same block ids, net amount, Ocean's fee, no split), so the live pool's re-reads replace them; until it did, a fresh stack had one payout in 400 days.
  - Would remove it: a backfill in the worker, or `transactions` answering a range from the pool's API.
- **The Whatsminer mock shares state between instances.** `createServer` merges its default state shallowly, so every mock shares one `summary` and one `setting` object.
  - Workaround: `devices.js` passes each mock its own copies.
- **The SATEC mock's power can't be changed live.** Its registers are encoded into buffers once, at start.
  - Workaround: `devices.js` writes the power register's buffer directly.
- **SATEC provisioning rejects devices on one IP.** Several mock meters on `127.0.0.1`, each on its own port, are refused by default.
  - Workaround: `conf.allowDuplicateIPs: true`, as mvp-site sets it.
- **No market-data worker.** Nothing in MDK sources BTC price, network hashrate or hashprice, though the devkit's finance types consume them.
  - Workaround: `workers/mempool`.
- **No pool reports a subsidy / fee split.** The pool service's `transactions` log carries each block's net earning and the pool's fee, never the block subsidy against transaction fees, which Subsidy / Fee and the Revenue Summary donut need.
  - Workaround: the financials report splits each payout by the network's fee share on its day, from `workers/mempool`'s `fee_share` channel, and labels the split as estimated.
  - Would remove it: an optional `subsidy` / `fees` per payout in a pool contract channel.
- **The Ocean mock's pool fee is on the whole block.** `fees_collected_satoshis` is 2% of the block reward, while `satoshis_net_earned` is the account's 0.1% share, so the fee reads 20 times the payout.
  - Workaround: `dev/mock-site/devices.js` starts the mock with its own `createServer` and adds an `onSend` hook to the Fastify app it returns: `restateFee` restates the fee from the net earnings on the way out (the worker runs under `mdk run`, out of reach).
- **The Ocean mock's server needs Fastify, a dev dependency of its package.** `mock/server.js` requires `fastify`, which `ocean-mdk-worker` lists only under `devDependencies`, so installing the package doesn't install it.
  - Workaround: `dev/package.json` pins `fastify` itself. Keep it on a version the mock's routes run on.
  - Would remove it: the mock computing the fee on the account's share.

## Kernel and client

- **The Kernel silently rejects a re-bound device.** A device id stays bound to the worker that first registered it, across restarts. A new worker claiming it is rejected, but only in a debug log. The worker still starts, and pulls for that device answer an empty body.
  - Fixed upstream: 0.14.0 refuses it with `ERR_WORKER_DEVICE_CONFLICT` (or `ERR_WORKER_KEY_CONFLICT` for a re-keyed worker), and `mdk run` reports the refusal, naming the binding to release. The collector still retries a failed pool read after a minute.
- **The Gateway coerces request bodies, and turns a nullable's `null` into `0`.** Routes are validated by Fastify's Ajv with its default `coerceTypes: "array"`. A nullable number written as `anyOf: [{ type: "number", … }, { type: "null" }]` (what `z.toJSONSchema` emits once the number has bounds) has `null` coerced to `0` by the first branch, so the body reaches the controller changed: a cleared Cost Input month was saved as $0.
  - Workaround: `collapseNullable` in `ui-src/api/route-table.ts` writes each such anyOf as `type: ["number", "null"]`, which Ajv leaves alone; `route-table.test.ts` keeps request bodies free of them.
  - Fixed upstream in part: 0.14's `mdk validate app` warns about a request body schema that would lose a JSON `null` to coercion. The Gateway still coerces.
  - Would remove it: the Gateway validating without type coercion (bodies are JSON, already typed).
- **A stack without `spec.network.dht` needs the public DHT.** `mdk run` joins the public `*.hyperdht.org` bootstrap unless `mdk.yaml` names a private one. Where outbound UDP to it is blocked, every worker fails with `ERR_WORKER_IDENTITY_UNAVAILABLE` while the Kernel, the app and the Gateway report ready, so the stack looks healthy with no data. 0.14's `mdk init` writes a loopback bootstrap into new projects; an existing `mdk.yaml` keeps the public one.
  - Workaround: the dev stack runs on a loopback bootstrap (`spec.network.dht`, from fleet.json's `dht`; `mdk run` starts it in the Kernel's process).
  - Fixed upstream in part: tetherto/mdk-prv#852 (0.14.0) has `mdk run` follow an unreachable worker's `ERR_WORKER_IDENTITY_UNAVAILABLE` with a hint naming the public DHT and the `spec.network.dht` fix. 0.14.0 also has the Kernel report every peer it can't reach, for a worker hosted in another process too. The stack still reports ready.
- **An unreachable worker answers `{}`, not an error.** `pullTelemetry` resolved to an empty object when the Kernel had no channel to the worker.
  - Fixed upstream: 0.14.0 answers `{ error }` with `ERR_DEVICE_NOT_FOUND`, `ERR_WORKER_NOT_ROUTABLE` or `ERR_WORKER_UNREACHABLE`, which the collector reports. It still refuses a pool answer with no `value`.
- **A worker whose API hangs fails as a destroyed channel.** When `workers/mempool`'s requests to its `baseUrl` hang (a network that drops them, so each waits for its timeout), the app's pull fails with `ERR_MDK_CLIENT_UNAVAILABLE: CHANNEL_DESTROYED: channel destroyed`, which reads like the Kernel being down, instead of the worker's `ERR_MEMPOOL_UNREACHABLE`. A refused connection fails fast and the worker's own error comes through. Seen on 0.14.0 with mempool.space blocked.
  - Workaround: the collector keeps a failing source's error whatever its code (`sources.errors` in `/site`), and the Financials pages say the source is wired but not loading rather than not wired. The standalone stack doesn't depend on mempool.space any more (the mock market).
  - Would remove it: the Kernel passing a handler's error code through to the caller.
- **`mdk rbac init` can't run offline.** After writing `spec.rbac` it applies the policy to a running Kernel, and with none up it waits before giving up. A generated `mdk.yaml` needs that block on every run, in CI too. Still so at 0.14.0, though it now gives up after 5 s a try.
  - Workaround: `dev/mock-site/generate.mjs` calls the CLI's own `bindSubject`, `planAppGrant` and `writeAppGrant` (from `node_modules/@tetherto/mdk-cli/dist/lib`) and skips the apply. The file is identical to what `mdk rbac init` writes.
  - Would remove it: an `--offline` / `--no-apply` flag on `mdk rbac init`, or a public export of its write step.

## Dashboard

- **A dashboard scaffolded before 0.12.1 breaks on an SDK at 0.12.1, after a clean install.** 0.12.1 removed `@tetherto/mdk-fonts` (JetBrains Mono now comes from `@fontsource-variable/jetbrains-mono`, declared in the template's `src/fonts.css`). An older dashboard still lists it as a `file:` link into the SDK and imports its CSS. npm installs the missing link as a dangling symlink without an error, so the break only shows when Vite fails to resolve the import.
  - Workaround: `npm run setup` records the CLI version it set up (`node_modules/.mdk-setup`); when it has moved, it creates the dashboard again.
  - Would remove it: a migration note in the release notes, or `mdk` noticing a scaffold older than its template.
- **The header brand is the dashboard's.** "Reporting Tool Lite" at the top of the design is set by whoever ships the dashboard, not by the app.

## UI devkit

- **`DoughnutChart` keeps hidden slices while the labels stay the same.** Its legend state resets only when the slice labels change, so a chart fed other values under the same labels (the Miners tabs: one doughnut per tab, the same miner types) starts with the last data's hidden slices, and can open on "All slices hidden".
  - Workaround: `miners-page.tsx` keys the doughnut by tab, so each tab mounts a fresh one.
  - Would remove it: `DoughnutChart`'s `resetKey` prop, added in tetherto/mdk-prv#1159.
- **`MinersActivityChart` can't show maintenance.** Its `tiles` variant is MOS's per-unit status row, but it always renders the without-maintenance list (offline, error, sleep, low, normal, high, `disconnected` as "empty"); `MINERS_ACTIVITY_ITEMS` has a with-maintenance list no prop selects, and its tile colours aren't exported.
  - Workaround: the Mining Unit Power Summary (`unit-power-summary.tsx`) draws its own row of `Tag`s in the app's status colours, with maintenance last.
  - Would remove it: `MinersActivityChart`'s `withMaintenance` prop, added in tetherto/mdk-prv#1159; the summary can then render `<MinersActivityChart withMaintenance showLabel={false} />` per unit, as MOS does, and drop its `Tag` row and CSS.

## Docs

- **The docs are stale on reporting.** The mdk-docs site (last reviewed at 0.3.0–0.5.0) recommends reporting composites (`Hashrate`, `HashBalance`, …) and worker tail-log history. `develop` has removed the composites and deprecated the tail-log built-ins.
- **Removed demo worker still referenced.** The docs and CLI error messages point at `backend/workers/samples/demo-worker`, which no longer exists.
