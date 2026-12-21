# QA guide

How to run Reporting Tool Lite for testing, and what to check. There are two ways to run it:

- **Standalone:** the app's own dev stack. A simulated site (800 miners over 4 mining units, 5 meters, an Ocean pool account, market data) drives MDK's real workers, and 400 days of history are seeded on the first start. Use it for functional testing: every page has data. Two more stacks run the same site with edge cases in its history, or with only 3 days of it (A6), and `npm run dev:check` tells a data, report or UI problem apart (A7).
- **In an MDK project:** the app installed into an MDK stack with `mdk add app`, as an operator would. Use it to test installation, permissions and how the app behaves on a site with nothing wired yet.

Both run the same app. The test cases below say which setup each one needs.

## Before you start

| You need                  | Why                                                                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node 24 or later          | The app and MDK need it. `node -v` to check.                                                                                                                                      |
| Read access to the repo   | `tetherto/mdk-app-reporting-tool-prv`, private, branch `main`. See Which build below.                                                                                             |
| GitHub SSH access         | `mdk add app github:…` fetches the app with git over SSH. `ssh -T git@github.com` should greet you.                                                                               |
| Free ports                | 3847 (Gateway), 3848 (Kernel), 3030 (dashboard), UDP 49737 (the stack's DHT, on loopback). Standalone also uses 14001–14800, 15020–15100 and 15200 for the mock devices and APIs. |
| Internet                  | For setup only (npm and GitHub). The standalone stack runs offline: its market data comes from a mock market API, and its DHT bootstrap runs on loopback.                         |
| Chrome, Firefox or Safari | The dashboard is a web app at http://localhost:3030.                                                                                                                              |

Passwords for dashboard users must be at least 12 characters.

## Which build to test

This round tests **`tetherto/mdk-app-reporting-tool-prv`, branch `main`**, on MDK 1.0.0 from npm:

| Repo and ref                                       | What it is                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| `mdk-app-reporting-tool-prv` `main`                | **This round.** MDK 1.0.0 from npm, package `reporting-tool-lite`.             |
| `mdk-app-reporting-tool-prv` `test/release-0.14.0` | The earlier round: MDK 0.14.0 vendored in `vendor/mdk/` before it was on npm.  |
| `mdk-app-reporting-tool` (public mirror)           | Released v0.13.0, and its package is named `@tetherto/mdk-app-reporting-tool`. |

Installing from the mirror reports success and runs, so the only sign you are testing the wrong build
is the version in the output. Check it the way "Reporting a bug" below does.

## A. Standalone

### A1. Set up

```bash
git clone --branch main git@github.com:tetherto/mdk-app-reporting-tool-prv.git
cd mdk-app-reporting-tool-prv
npm run setup
```

Setup installs MDK 1.0.0 from npm, fetches MDK's SATEC worker from the `v1.0.0` release, builds the app's UI and creates a local dashboard in `dev/apps/dashboard` with `mdk create dashboard`. The first run takes a few minutes. After you pull a change to the MDK version, run `npm run setup` again: it notices the new version and creates the dashboard again.

Optional, to confirm the build before testing:

```bash
npm run check    # format, lint, typecheck, unit tests, route table, UI build, `mdk validate app`
```

### A2. Start

```bash
npm start
```

This starts the mock devices, the MDK stack (Kernel, Gateway, workers, the app) and the dashboard. Wait for `✔ gateway listening on http://localhost:3847` and the dashboard's `Local: http://localhost:3030/`. On the very first start the app seeds 400 days of history, which takes about a minute; reports are empty until it finishes. The Financials pages also wait for the first market-data sync, a minute or so later: until then their USD figures say no market data is wired.

For day-to-day work, three terminals give you separate logs:

```bash
npm run dev:stack       # mock devices + Kernel, Gateway, workers, the app
npm run dev:dashboard   # the dashboard on :3030
npm run dev:ui          # only when changing the app's UI: rebuilds on save, then reload the browser
```

Stop with Ctrl+C.

### A3. Create test users

With the stack running, in another terminal:

```bash
npm run dev:user -- qa-editor                                      # viewers + cost-editors: reads everything, can save costs
npm run mdk -- user add qa-viewer --dir dev --group viewers        # viewers only: reads everything, cannot save costs
```

Each prompts for a password (12 characters or more). Users are kept in `dev/.mdk/` and survive restarts. Each stack in A6 has its own users: add `--edge-cases` or `--short-history` to `dev:user`, and use `--dir dev/edge` or `--dir dev/short` in place of `--dir dev`.

### A4. Open the app

Go to http://localhost:3030 and sign in. The app's pages are in the sidebar under **Operations** and **Financials**, at `/app/reporting/…`, and its last-24-hours card is on **Home**.

### A5. Reset

| To reset                    | Do                                                                                                                               |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| The app's history and costs | Stop the stack, delete `dev/.mdk/apps/reporting/store`, start again. History and example costs are seeded again. Users are kept. |
| Everything, users included  | Stop the stack, delete `dev/.mdk`, start again, and create the users again.                                                      |
| An A6 stack                 | The same, in `dev/edge/.mdk` or `dev/short/.mdk`.                                                                                |
| The dashboard               | Delete `dev/apps/dashboard`, then `npm run setup`: it creates the dashboard again.                                               |

The mock site is deterministic: the same time always gives the same readings, market data included, so a reset doesn't change the numbers. You can't switch a single miner off by hand; the simulation decides which miners are offline or sleeping. The miners in maintenance are a fixed set, one per mining unit, declared in `dev/mdk.yaml`.

### A6. Edge cases and a short history

Two more stacks run the same mock site. Each keeps its own Kernel, users and history (in `dev/edge/.mdk` and `dev/short/.mdk`), and only one stack runs at a time:

```bash
npm start -- --edge-cases        # or: npm run dev:stack -- --edge-cases, with npm run dev:dashboard
npm run dev:user -- qa-editor --edge-cases

npm start -- --short-history     # 3 days of history
npm run dev:user -- qa-editor --short-history
```

The **edge-case** site is in `America/New_York`, and its history holds these edges. Day 0 is the UTC day you first started the stack; the edges stay on the same days until you reset it (A5). Times are UTC, so the site's own days start 4 or 5 hours later.

| When (before day 0)       | Edge                                  | Where it shows                                                                             |
| ------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------ |
| 60 to 53 days             | Payouts without the pool's fee        | Revenue Summary, daily: gross figures say the pool fee isn't reported; net figures render. |
| 45 to 43 days             | No samples at all (the app was down)  | Daily: no bucket for the missing day, partial days either side. Never zeros.               |
| 33 days                   | A payout of 0 BTC                     | Revenue Summary, daily: a 0 bar.                                                           |
| 32 to 30 days             | No payout                             | Revenue Summary, daily: no bars on those days.                                             |
| 25 days, 06:00–12:00      | No samples                            | That day covers 18 hours; Hourly shows the hole.                                           |
| 20 to 18 days             | Mining Unit 3 entirely offline        | Hashrate dips by MU-3's share (Mining Unit View: MU-3 at 0); Miners Status: Offline.       |
| 15 days, 08:00–14:00      | 30% of Mining Unit 2 in error         | Hourly: Error spikes to about 60 miners.                                                   |
| 12 days, 14:00–18:00      | The whole site sleeping (curtailment) | Hourly: hashrate 0, every miner sleeping (600: MU-4 joins later).                          |
| 10 to 9 days              | Meter PM-02 missing                   | Energy › Consumption: no PM-02 energy that day; the site meter still reads.                |
| 3 days                    | Mining Unit 4 commissioned            | Before it: 600 miners and no MU-4 anywhere; after: 800.                                    |
| 3 and 5 months            | No costs entered                      | Cost Input: empty months. Cost pages over a period including them: "No costs entered".     |
| 4 months                  | Energy cost only                      | Cost Input: operations empty for that month; cost figures over it say no costs entered.    |
| 1 Nov 2026 and 8 Mar 2026 | Daylight saving ends and starts       | Daily: those days cover 25 and 23 hours.                                                   |

The **short-history** site has the mock site's figures over only its last 3 days: periods longer than that show what there is, and ranges before it show "No data in this period".

### A7. Is it the data, the report or the UI?

When a page looks wrong, `dev:check` says which layer is at fault. For every figure of a route over a range it prints three values: what the simulation says (`sim`), the same figure over the app's stored samples (`store`), and the route's answer (`api`):

```bash
MDK_USER=qa-editor MDK_PASSWORD=<password> npm run dev:check
npm run dev:check -- --route operations --granularity hour --start 2026-11-01 --end 2026-11-03
npm run dev:check -- --edge-cases --all         # that stack; --all lists every bucket
```

| It says                 | The problem is in                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `data: store ≠ sim`     | The data: the seed, a mock device or the collector stored something else than the site did.     |
| `report: api ≠ store`   | The report: the app's totals or report code computed the figure wrong.                          |
| `✔ every figure agrees` | If the page still shows something else for the same range, the UI: compare the page with `api`. |

It covers Operations (hashrate, power, efficiency, energy, miner counts and status), Energy › Consumption, the Financials payouts (count, BTC, pool fee, revenue at the payout day's price), every stored market price and network figure, and the Miners snapshot. Seeded history must match exactly; the last minutes, collected live through the real workers, match within a small tolerance (meters move in steps of about 21.7 kW). It reads the running stack's store directly and needs the stack running.

## B. In an MDK project

This is the operator's path: an MDK project, the app installed into it, and a dashboard. Use the MDK CLI from npm. In these steps, `mdk` means:

```bash
alias mdk="npx --yes @tetherto/mdk-cli@1.0.0"
mdk --version    # 1.0.0
```

The project uses the same Kernel and Gateway ports as the standalone stack, so stop that one first, or give this
project its own ports throughout.

### B1. Create a project

`mdk onboard` asks which workers, apps and dashboard to include and writes the project. It needs an interactive terminal. For a bare project without it:

```bash
mkdir rt-qa && cd rt-qa
npm init -y
cat > mdk.yaml <<'EOF'
apiVersion: mdk/v1
kind: Stack
metadata:
  name: rt-qa
spec:
  network: { dht: { host: 127.0.0.1, port: 49747 } }   # private DHT on loopback; a port apart from the standalone stack's
  kernel: { port: 3848 }
  gateway: { port: 3847 }
EOF
mdk rbac init        # access for the CLI and the Gateway: `mdk user add` needs it
```

With no stack running, `mdk rbac init` ends with "no Kernel key …; spec.rbac is valid; the Kernel applies it when it next starts". That's expected.

Without `spec.network`, the stack joins the public DHT, and where outbound UDP is blocked no worker registers while everything reports ready (see Known issues).

### B2. Install the app

```bash
mdk add app github:tetherto/mdk-app-reporting-tool-prv#main --name reporting
```

Expect `✔ Added app reporting → reporting-tool-lite`, with the app added to `package.json` and `spec.apps`, the
commit it resolved to pinned in `package.json`, and a `spec.rbac` role `app-reporting` granting the app the Kernel
access its `mdk-app.yaml` asks for. The fetch is git over SSH, so SSH access to the private repo is what this step
needs.

A ref other than `main` is a different build (see Which build to test): `#main` on the public mirror
installs released v0.13.0 as `@tetherto/mdk-app-reporting-tool`, and `✔ Added app` looks the same either way. Use a
tag (`#v0.1.0`) once 0.14 releases are tagged, or a commit SHA to pin one build.

Name the app `reporting`: B4's Cost Input rule names that resource, and the test cases below use
`/apps/reporting/…` paths.

### B3. Give the app a site config

The app reads a site config and a hardware catalogue from the project directory, at the paths its `config` block in `mdk.yaml` names (`./config/site.json` and `./config/hardware-catalogue.json` by default). Nothing writes them for you.

Run B5 once **before** writing them, as a test of its own: the stack must start, `mdk run` must print a warning naming both files, and every Reporting page must say "This app has no site config yet" with a link to the README. The other apps and workers must run normally. Before this was fixed, `mdk run` stopped with `ERR_CONFIG_MISSING` and nothing started at all.

Then give it a config. For a quick start, copy the mock site's:

```bash
mkdir config
cp /path/to/mdk-app-reporting-tool-prv/dev/config/*.json config/
```

They name workers (`mu-1` … `mu-4`, `pm-01` …, `ocean`, `mempool`) that this project doesn't have, so the app runs with nothing wired: the empty-site test cases. To test with data, use the standalone setup, or add real workers to `mdk.yaml` and write the site config as the README's "Run it on a real site" describes.

`config.example/` in the package is the other starting point: a named site with no mining units, which the app accepts and reports nothing on.

### B4. Roles for viewers and cost editors

A new project has no role that lets a user read the app. Add these to `spec.rbac` in `mdk.yaml` (under the roles and bindings `mdk rbac init` and `mdk add app` wrote):

```yaml
roles:
  - name: viewer
    rules:
      - resources: ["*"]
        verbs: [get, list]
  - name: cost-input
    rules:
      - resources: [reporting/api/reporting/costs]
        verbs: [update]
bindings:
  - role: viewer
    subjects:
      - kind: Group
        name: viewers
  - role: cost-input
    subjects:
      - kind: Group
        name: cost-editors
```

If you named the app something other than `reporting` in B2, the resource is `<name>/api/reporting/costs`.

### B5. Run, users and dashboard

```bash
mdk run                                     # terminal 1: Kernel, the app, Gateway
mdk user add qa-editor --group viewers --group cost-editors     # terminal 2, prompts for a password
mdk user add qa-viewer --group viewers
mdk create dashboard                        # see Known issues: it may retry its install with --legacy-peer-deps
mdk run dashboard                           # http://localhost:3030
```

`mdk run dashboard` prints `[mdk-installed-apps] reporting`: the dashboard found the app in `mdk.yaml`. `mdk create dashboard` points
`apps/dashboard/.env` at this project's Gateway; if you move the Gateway later, change `VITE_GATEWAY_URL` there or the
dashboard signs in against the wrong stack.

If you change `spec.rbac` while the stack runs, apply it with `mdk rbac apply`.

## Test cases

`S` = standalone (A), `P` = MDK project (B). Unless a case says otherwise, sign in as `qa-editor`.

### Install and start

| ID    | Setup | Steps                             | Expected                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----- | ----- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IN-1  | S     | A1, then `npm run check`          | Every step passes; the last line says the app is valid: 7 routes, 2 permission rules, UI.                                                                                                                                                                                                                                                                                                                                               |
| IN-2  | S     | `npm start` on a fresh `dev/.mdk` | Kernel, 4 miner workers, `pool`, `market`, `app reporting` and the Gateway report ready. History is seeded once.                                                                                                                                                                                                                                                                                                                        |
| IN-3  | P     | B2                                | `✔ Added app reporting → reporting-tool-lite`; `mdk.yaml` gains the `spec.apps` entry and the `app-reporting` role, and `package.json` pins the commit the ref resolved to. A different package name means the wrong build (see Which build to test).                                                                                                                                                                                   |
| IN-4  | P     | Start with no `config/` (skip B3) | The whole stack starts: `✔ app reporting ready`, `✔ gateway listening`, the project's own workers and apps too. `mdk run` warns that the app has no site config, naming `config/site.json` and `config/hardware-catalogue.json`. Every Reporting page says "This app has no site config yet" and links to the README; the Home card says the same. `GET /apps/reporting/api/reporting/operations` answers 503 `ERR_APP_NOT_CONFIGURED`. |
| IN-4b | P     | After IN-4, do B3 and restart     | `✔ app reporting ready`; the pages render the empty site instead of the notice.                                                                                                                                                                                                                                                                                                                                                         |
| IN-5  | P     | B3, B5                            | `✔ app reporting ready`, `✔ gateway listening`.                                                                                                                                                                                                                                                                                                                                                                                         |
| IN-6  | S, P  | Restart the stack                 | Reports keep their history; costs entered before the restart are still there.                                                                                                                                                                                                                                                                                                                                                           |

### Navigation and permissions

| ID   | Setup | Steps                                                   | Expected                                                                                                                                                                                        |
| ---- | ----- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AU-1 | S, P  | Open http://localhost:3030 signed out                   | Sign-in page. Wrong password: an error, no access.                                                                                                                                              |
| AU-2 | S, P  | Open http://localhost:3030                              | Home. Sidebar: Home, **Operations** (Dashboard, Hashrate, Energy, Efficiency, Miners), **Financials** (Revenue Summary, Cost Summary, Subsidy / Fee, Hash Balance, Energy Balance, Cost Input). |
| AU-3 | P     | Sign in as a user in no group                           | The app's pages load but every report fails with a permission error (`ERR_AUTH_FORBIDDEN … may not get …`).                                                                                     |
| AU-4 | S, P  | Click each sidebar entry                                | The page opens and its sidebar entry is highlighted.                                                                                                                                            |
| AU-5 | S     | On Hashrate, pick **Weekly**, then **Mining Unit View** | The URL gains `?granularity=week` / `?view=unit`, and **Hashrate** stays highlighted in the sidebar.                                                                                            |
| AU-6 | S     | Copy a report URL with its query into a new tab         | The same period, buckets and view open.                                                                                                                                                         |
| AU-7 | S, P  | Open `/app/reporting/does-not-exist`                    | The dashboard's 404 page.                                                                                                                                                                       |
| AU-8 | S, P  | Leave a page open past the session's token lifetime     | The session refreshes silently, or returns you to sign-in. No blank page.                                                                                                                       |

### Home

| ID   | Setup | Steps                        | Expected                                                                                                                |
| ---- | ----- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| HO-1 | S     | Open Home                    | A "Reporting Tool Lite — last 24 hours" card: Hashrate (PH/s), Power (kW), Efficiency (W/TH/s), and "Open the reports". |
| HO-2 | S     | Click "Open the reports"     | The app's Dashboard page.                                                                                               |
| HO-3 | P     | Open Home with nothing wired | The card shows `—` for each figure.                                                                                     |

### Period and buckets (every report page)

| ID   | Setup | Steps                                                                             | Expected                                                                                                                                               |
| ---- | ----- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PE-1 | S     | Open any Operations page                                                          | Default period Last 30 days, Daily buckets. Financials pages default to Last 12 months, Monthly.                                                       |
| PE-2 | S     | Try each preset: Last 24 hours, 7 days, 30 days, 90 days, 12 months, Year to date | The date range and charts update. The buckets switch to the preset's own (24h: Hourly, 7–30 days: Daily, 90 days: Weekly, 12 months and YTD: Monthly). |
| PE-3 | S     | Pick a custom range in the date picker                                            | Charts cover exactly those days.                                                                                                                       |
| PE-4 | S     | Check which bucket buttons are enabled for each range                             | Hourly up to 31 days; Daily up to 3 years; Weekly from 14 days; Monthly from 60 days. Others are disabled, not hidden.                                 |
| PE-5 | S     | Change the period, then press **Reset**                                           | The page's default period and buckets come back.                                                                                                       |
| PE-6 | S     | Pick a range before the history starts                                            | "No data in this period" (or empty charts with that message), no error.                                                                                |

### Operations

| ID   | Setup | Page       | Steps                                                      | Expected                                                                                                                                                                                                   |
| ---- | ----- | ---------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OP-1 | S     | Dashboard  | Open it                                                    | Four cards: Hashrate (with dashed Nominal Hashrate), Power Consumption, Site Efficiency (with Nominal), Miners Status (stacked: Online, Error, Offline, Sleep, Maintenance).                               |
| OP-2 | S     | Dashboard  | Expand a card (corner icon)                                | The chart fills the screen; closing returns to the grid.                                                                                                                                                   |
| OP-3 | S     | Hashrate   | Switch Site View / Miner Type View / Mining Unit View      | Site: one series. Miner type: SEALMINER A3 Pro Air, Antminer S23 and WhatsMiner M70S. Mining unit: one bar per unit, averaged over the period, with a Mining Unit filter instead of bucket buttons.        |
| OP-4 | S     | Hashrate   | Hover a chart point                                        | Tooltip with the bucket's time and value in PH/s.                                                                                                                                                          |
| OP-5 | S     | Energy     | Open the **Consumption** view                              | Energy per meter (PM-01 … PM-04) and the site meter, in MWh. **Export** downloads a CSV of the current view.                                                                                               |
| OP-6 | S     | Efficiency | Switch views                                               | W/TH/s per site, model and unit, with nominal efficiency.                                                                                                                                                  |
| OP-7 | S     | Miners     | Open it                                                    | "Snapshot data" banner: "Miner counts as of DD-MM-YYYY HH:mm" and Refresh; total miner count 800, split 400 Antminer S23 / 200 SEALMINER A3 Pro Air / 200 WhatsMiner M70S; a status chart over the period. |
| OP-8 | S     | Miners     | **Refresh**, then the Miners Offline / in Maintenance tabs | The snapshot time moves to now; each tab shows that subset's counts.                                                                                                                                       |
| OP-9 | S     | All        | Compare Dashboard's hashrate with Home's 24h average       | They agree for the last day.                                                                                                                                                                               |

### Financials

| ID   | Setup | Page            | Steps                                                                            | Expected                                                                                                                                                                                                           |
| ---- | ----- | --------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FI-1 | S     | Revenue Summary | Open it                                                                          | Tiles: Total Bitcoin, Revenue at Receipt Price (with effective $/BTC), Revenue at Report Price (with current $/BTC). Mining Revenue chart; Subsidy / Fees donut; per-MWh and per-PH/s/day tiles.                   |
| FI-2 | S     | Revenue Summary | Check the arithmetic on the tiles                                                | Revenue at receipt ÷ Total Bitcoin = the effective $/BTC shown. Revenue at report = Total Bitcoin × current price.                                                                                                 |
| FI-3 | S     | Revenue Summary | Toggle BTC / sats (page) and BTC / sats / USD at Receipt / USD at Report (chart) | Figures and axis switch unit; sats are whole numbers.                                                                                                                                                              |
| FI-4 | S     | Cost Summary    | Open it                                                                          | Production Cost / Price chart ($k/BTC), Operations / Energy donut with shares adding to 100%, All-in / Energy / Operations $/MWh tiles, Avg All-in Cost chart.                                                     |
| FI-5 | S     | Cost Summary    | Check the donut                                                                  | Operations share = operations $ ÷ (operations + energy) $ for the period, matching the tiles' "in the period" totals.                                                                                              |
| FI-6 | S     | Subsidy / Fee   | Open it                                                                          | "Your pool does not report the subsidy / fee split. Revenue Summary estimates it from the network's fee share.", with a **See the estimate** link that opens Revenue Summary. Average Fees in sats/vB chart below. |
| FI-7 | S     | Hash Balance    | Switch Hash Revenue / Hash Cost and USD / BTC                                    | Site hash revenue and network hashprice in $/PH/s/day (or sats); network hashrate (EH/s). Hash Cost: cost per PH/s/day.                                                                                            |
| FI-8 | S     | Energy Balance  | Open it                                                                          | Revenue and cost per MWh over the period. No downtime block (no downtime source exists).                                                                                                                           |
| FI-9 | S     | Any             | **Set Monthly Cost** (Cost Summary, Hash Balance, Energy Balance)                | Opens Cost Input.                                                                                                                                                                                                  |

### Cost Input

| ID   | Setup | Steps                                                                         | Expected                                                                                                                                                                           |
| ---- | ----- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI-1 | S     | Open Cost Input                                                               | Twelve months for the current year; months already entered show amounts, others "Cost in USD".                                                                                     |
| CI-2 | S     | Switch the year                                                               | That year's months load.                                                                                                                                                           |
| CI-3 | S     | Enter `11250` energy and `3100` operations for an empty month, **Save Costs** | Saved; amounts show as `11,250.00` and `3,100.00`. A reload keeps them. Cost Summary includes the month.                                                                           |
| CI-4 | S     | Clear a month's amounts, save                                                 | The month is empty again (not $0). Cost pages show "No costs entered" for it.                                                                                                      |
| CI-5 | S     | Type `12.345`, leave the field                                                | Rounds to `12.35`.                                                                                                                                                                 |
| CI-6 | S     | Type `1,2a3` or `-5`                                                          | The field is marked invalid, **Save Costs** is disabled, and the footer says "Enter amounts as non-negative numbers, or leave them blank".                                         |
| CI-7 | S     | Edit a field, then **Discard changes**                                        | The saved amounts come back.                                                                                                                                                       |
| CI-8 | S, P  | As `qa-viewer`: edit a month and **Save Costs**                               | Refused: `ERR_AUTH_FORBIDDEN: qa-viewer may not update reporting/api/reporting/costs` under the table. Nothing is saved. (The fields are editable for a viewer; see Known issues.) |

When you edit a filled amount, put the cursor where you mean to type (on macOS, Cmd+← / Cmd+→ go to the start and end; Home and End don't move it in a text field), or select all and retype. Typing where you happened to click inserts digits mid-number, which is ordinary text-field behaviour, not a bug.

### Nothing wired (setup P after B3)

| ID   | Steps                                 | Expected                                                                                            |
| ---- | ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| NW-1 | Open every page                       | No error page, no failed requests in the browser's console.                                         |
| NW-2 | Operations pages                      | "No data in this period. Pick another range."                                                       |
| NW-3 | Miners                                | "No snapshot yet. Refresh to take one."                                                             |
| NW-4 | Revenue Summary, Subsidy / Fee        | Every revenue tile and chart: "No pool wired" / "No pool is wired." with a **Wire your pool** link. |
| NW-5 | Cost Summary, Hash and Energy Balance | "No costs entered" with **Open Cost Input**, until costs are entered; then the cost figures render. |

The README's "When a source is missing" table lists what each page does without a pool, market data, meters or costs. To test one source at a time, remove its device from `config/site.json` (for example `"market"`) and restart.

### Market data (setup S)

| ID   | Steps                                                                                                                                                                                                            | Expected                                                                                                                                                                                       |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MK-1 | Open every Financials page, with or without internet                                                                                                                                                             | Every USD figure, network hashprice and the estimated split render.                                                                                                                            |
| MK-2 | Hash Balance, Last 12 months                                                                                                                                                                                     | Avg Hash Revenue is 98% of Avg Network Hashprice: the pool's 2% fee.                                                                                                                           |
| MK-3 | Stop, then in `dev/short/mdk.yaml` set the `mempool` device's `baseUrl` to `http://127.0.0.1:9`, delete `dev/short/.mdk/apps/reporting/store`, `npm start -- --short-history`; afterwards `npm run dev:generate` | Financials USD widgets: "Market data is wired but not loading…" with **Check market data**, not "No market data wired". `GET /site`: `sources.errors.market` holds the error, `market: false`. |

### Edge cases (setup S, `--edge-cases`, A6)

| ID   | Page                     | Steps                                                               | Expected                                                                                                                   |
| ---- | ------------------------ | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| EC-1 | Hashrate                 | Last 30 days, Daily, then Mining Unit View                          | The MU-3 outage and the curtailment dip; MU-4 only in the last 3 days. No error, no gap filled with zeros.                 |
| EC-2 | Dashboard                | Custom range around the curtailment, Hourly                         | Hashrate 0 and Sleep 600 (every miner then) for its 4 hours; Power drops to the sleeping miners' draw.                     |
| EC-3 | Dashboard                | Last 90 days, Daily, around the two-day gap                         | No bucket for the missing day; the days either side are partial, not zero.                                                 |
| EC-4 | Energy › Consumption     | Around the PM-02 day                                                | PM-02 has no energy that day; the other meters and the site meter do.                                                      |
| EC-5 | Revenue Summary          | Last 90 days, Daily                                                 | No bars on the three unpaid days, a 0 on the zero day; gross figures over the no-fee week say the pool fee isn't reported. |
| EC-6 | Cost Summary, Cost Input | Last 12 months; then the empty and energy-only months in Cost Input | "No costs entered" with **Open Cost Input**; Cost Input shows the months empty or energy only.                             |
| EC-7 | Any Operations page      | A range over 1 Nov 2026, Daily                                      | Buckets are New York days; the 1 Nov bucket covers 25 hours.                                                               |
| EC-8 | All                      | `npm run dev:check -- --edge-cases` for day, hour, week and month   | `✔ every figure agrees`.                                                                                                   |

### Short history (setup S, `--short-history`, A6)

| ID   | Steps                                    | Expected                                                                                 |
| ---- | ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| SH-1 | Every page, default periods              | Data for the last 3 days only; longer periods show it without errors or invented values. |
| SH-2 | A range ending before the history starts | "No data in this period", no error.                                                      |

### API

Every route is also reachable directly, which helps when a page looks wrong: compare the page with the response.

```bash
API=localhost:3847/apps/reporting/api/reporting
curl -s $API/site | jq '{sources, history, collector}'
```

| ID   | Request                                                                           | Expected                                                                                                                                                                                                                                                                                                                |
| ---- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AP-1 | `GET /site`                                                                       | `collector.kernelConnected: true`, `status: "ok"`, `lastError: null`, `missingDevices: 0`, `lastSampleAt` within the sample interval (60 s standalone, 300 s default). `status: "degraded"` means a worker's list left devices out: `warning` names the workers and devices, read offline. `sources` says what's wired. |
| AP-2 | `GET /operations`, `/consumption`, `/financials`, `/miners`, `/costs`             | 200 with JSON.                                                                                                                                                                                                                                                                                                          |
| AP-3 | Any route without the `authorization` header                                      | 401 `ERR_AUTH_UNAUTHORIZED`.                                                                                                                                                                                                                                                                                            |
| AP-4 | `GET /operations?granularity=hour&start=<now−100 days>&end=<now>` (ms)            | 400 `ERR_BAD_RANGE: range too long for hour granularity` (limit 93 days; 3 years for other granularities).                                                                                                                                                                                                              |
| AP-5 | `start` equal to or after `end`                                                   | 400 `ERR_BAD_RANGE: start must be before end`.                                                                                                                                                                                                                                                                          |
| AP-6 | `granularity=minute`, `start=abc`, `costs?year=1999`                              | 400 naming the bad parameter.                                                                                                                                                                                                                                                                                           |
| AP-7 | `PUT /costs` with month 13, a negative amount, the same month twice, or no months | 400 each, naming the problem; nothing saved.                                                                                                                                                                                                                                                                            |
| AP-8 | `PUT /costs` with `"energyUsd": null`                                             | 200; the month's amount is cleared (stays `null`, not 0).                                                                                                                                                                                                                                                               |
| AP-9 | `PUT /costs` as `qa-viewer`                                                       | 403 `ERR_AUTH_FORBIDDEN`.                                                                                                                                                                                                                                                                                               |

The README's Routes table lists every route and its parameters.

## Known issues

As of 25 Nov 2026, with MDK 0.14.0 from npm.

| Issue                                                                                                                                                                                                                               | Where               | Workaround                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------ |
| `mdk create dashboard` (and setup) print npm's `Cannot read properties of null (reading 'edgesOut')` while installing the dashboard, then retry with `--legacy-peer-deps`.                                                          | MDK / npm 11.0–11.5 | None needed: the retry installs it. Upgrade to npm 11.6 to drop the error.           |
| A stack without `spec.network.dht` joins the public DHT. Where outbound UDP is blocked, workers fail with `ERR_WORKER_IDENTITY_UNAVAILABLE` while the Kernel, app and Gateway report ready; `mdk run` prints a hint naming the fix. | MDK                 | Set `spec.network.dht` (the dev stack does).                                         |
| A viewer can edit Cost Input and only learns on save that they may not. MDK doesn't tell an app's UI what the user may do.                                                                                                          | MDK                 | None; the save is refused correctly.                                                 |
| A market or pool worker whose API requests hang (a network that drops them) fails with `ERR_MDK_CLIENT_UNAVAILABLE: CHANNEL_DESTROYED` instead of its own error (`ERR_MEMPOOL_UNREACHABLE`).                                        | MDK                 | None needed: the notice says the source is wired but not loading, whatever the code. |
| On a stack's first start, Financials say no market data is wired until the first market sync, a minute or so after the seed.                                                                                                        | App                 | Wait a minute and reload.                                                            |

`docs/mdk-friction.md` lists everything in MDK the app works around.

## Reporting a bug

Include:

- **Setup:** standalone or MDK project.
- **Versions:** the app commit and the MDK version. Standalone: `git rev-parse --short HEAD` and `npm run mdk -- --version`. In a project: the `resolved` commit for `reporting-tool-lite` in `package-lock.json` and `mdk --version`. A dependency named `@tetherto/mdk-app-reporting-tool` instead means the public mirror was installed, which is v0.13.0 — see Which build to test.
- **The URL**, query included: it carries the period, buckets and view.
- **What you expected and what you saw**, with a screenshot.
- **The API response** for the same period (see [API](#api)), if a figure looks wrong.
- **The browser console** (errors and failed requests) and the stack's terminal output around the time.
