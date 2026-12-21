# The mock site

The dev stack (`dev/`) is a whole mining site on one machine: the miners, meters, pool account and market data are played by mock device and API servers, and real MDK workers talk to them exactly as they would to hardware. Only the devices and APIs are fake.

## What runs

| Part                                    | Worker                                                | Device mock                              | Hosted by                                                   |
| --------------------------------------- | ----------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------- |
| 1 SEALMINER A3 Pro Air unit, 200 miners | `sealminer-mdk-worker` (public, Bitdeer)              | the package's 4028 mock, one per miner   | `mdk run --dir dev`                                         |
| 2 Antminer S23 units, 200 miners each   | `antminer-mdk-worker` (public, Bitmain)               | the package's CGI mock, one per miner    | `mdk run --dir dev`                                         |
| 1 WhatsMiner M70S unit, 200 miners      | `whatsminer-mdk-worker` (public, MicroBT)             | the package's API v3 mock, one per miner | `mdk run --dir dev`                                         |
| 4 unit meters + the site meter          | MDK's SATEC worker (`startSatecWorker`)               | MDK's Modbus mock, one per meter         | `dev/mock-site/devices.js`                                  |
| Ocean pool account                      | `ocean-mdk-worker` (public, Ocean)                    | the package's Ocean API mock             | `mdk run --dir dev`; the mock in `dev/mock-site/devices.js` |
| Market data                             | `workers/mempool` (this repo)                         | the mock market API (`market.js`)        | `mdk run --dir dev`; the mock in `dev/mock-site/devices.js` |
| The app                                 | `reporting-tool-lite` (this repo, linked into `dev/`) |                                          | `mdk run --dir dev`                                         |

800 miners over 4 mining units of 200, 236.8 PH/s and 2,769.2 kW at nominal (11.70 W/TH). Three manufacturers: the
scope's fourth, a Canaan Avalon A16XP, has no worker an app outside the MDK repo can install — MDK ships
`@tetherto/mdk-worker-avalon` unpublished, and [its own guide](https://github.com/tetherto/mdk-prv/blob/release/0.14.0/docs/guides/miners/run-avalon-worker.md)
says it "resolves only through the workspace of an MDK repository clone". Mining Unit 4 doubles the Antminer model
until that changes.

The SEALMINER catalogue entry carries the scope's figures (290 TH/s, 3,625 W) and lists the firmware's own product
name, `A3 Air`, as an alias, so a reading that names the model still resolves to it.

The SATEC worker is a legacy (boot.js) worker, and `mdk run` only hosts contract-first ones. `devices.js` boots it the way MDK's run-a-site tutorial and `examples/mvp-site` do. It then publishes its key to `dev/.mdk/keys`, where the Kernel that `mdk run` started finds it. It isn't on npm: `npm run setup` takes it from the `tetherto/mdk` release tag that matches the CLI, into `dev/.mdk-satec/`.

## One simulation

`dev/mock-site/sim.js` decides what every device does at any moment. Each value is a pure function of the fleet's seed, the device and the time:

- **Miners:** status (mining, sleeping, error, offline), power mode, hashrate and power. Maintenance is a fixed set, `maintenance` miners per unit in `fleet.json`: MDK takes the mark from device metadata in `mdk.yaml` when a worker starts, so `dev:generate` declares them there (`container: maintenance`), and the seed and the live mocks read the same set.
- **Meters:** each unit meter reads its miners plus cooling and auxiliaries. The site meter reads every unit plus the site's own load.
- **Pool:** the fleet's share of each day's block rewards, against a mock network hashrate that grows about 2% a month.
- **Market:** the BTC price, and the network hashrate and per-block fees the pool's payouts are made of, so network hashprice and the site's hash revenue agree (the site earns 98% of it: the pool's fee).

Three things read it:

- `devices.js` sets every mock to the simulation once a minute. An offline miner's mock stops listening, and comes back when the miner does.
- `market.js`, the mock market `devices.js` hosts, serves the mempool.space routes `workers/mempool` reads, from the simulation. `marketLive: true` in `fleet.json` (then `npm run dev:generate`) points the worker at mempool.space instead.
- `seed.js` backfills the app's store with 400 days of history when the app config names it as `seed`. It runs once, then only fills the gap since the last stored sample. It also writes the pool's payouts for the whole history, since the Ocean worker only holds what it fetched since it started, and enters example costs on Cost Input for every seeded month (each month's simulated energy at $45/MWh energy and $12/MWh operations), once; they stay editable.

Because all of them read the same functions, the live readings continue the seeded history without a jump.

## Other stacks

`npm run dev:generate` writes two more stacks next to `dev/mdk.yaml`, from the same fleet and on the same mock devices (`dev/mock-site/stacks.js`). Each has its own state dir, so its Kernel, users and history never mix with another's; only one runs at a time.

| Stack                | Run with                       | What differs                                                                                                                      |
| -------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `dev/edge/mdk.yaml`  | `npm start -- --edge-cases`    | The site is in `America/New_York`, and its history holds the edge-case preset (`presets.js`): outages, gaps, pool and cost edges. |
| `dev/short/mdk.yaml` | `npm start -- --short-history` | 3 days of history.                                                                                                                |

The preset's edges sit at fixed offsets before an anchor, the UTC midnight of the stack's first seed, which the seed records; `docs/qa-guide.md` lists them. `sim.js` applies the miners' edges (a dark unit, a mass fault, a curtailment, a unit commissioned three days ago), so the pool's payouts follow them; `seed.js` applies the rest (sample gaps, a missing meter, payouts, costs). Live telemetry after the anchor is the mock site's. The preset's history is seeded hourly throughout, since the app counts a sample on the day it starts and three-hour samples would straddle its local midnights. A store refuses to be seeded with another preset than its first (`ERR_SEED_PRESET_MISMATCH`).

## Expected values

`dev/mock-site/truth.js` computes what each report should show from the simulation, for the sample times a store holds, with the reports' own definitions and without reading them. `npm run dev:check` sets it beside the store's raw rows and the API's answer and names the layer that differs (`docs/qa-guide.md`, A7); `ui-src/api/golden.test.ts` sets it beside the reports, for every granularity, on both presets.

## Changing the fleet

Edit `dev/mock-site/fleet.json`: units, models, miner counts, mock port ranges. Each unit takes one port per miner
from its `mockPortBase`, so keep the bases at least `miners` apart (200 at present: 14000, 14200, 14400, 14600, with
the meters on 15020, the pool on 15100 and the market on 15200). Then:

```bash
npm run dev:generate   # rewrites dev/mdk.yaml (and dev/edge, dev/short): one worker per unit, one device per miner
```

The models come from `dev/config/hardware-catalogue.json`, and the site layout from `dev/config/site.json`.

## Limits

- **Meter resolution:** the SATEC register encodes power in steps of about 21.7 kW, so meter readings move in those steps.
- **Pool split:** the Ocean mock pays net earnings per block, and each simulated day's payout is one block. It reports no subsidy/fee split, as with a real Ocean account, so the Financials pages split payouts by the network's daily fee share from the market data.
- **Pool fee:** the Ocean mock reports its 2% fee on the whole block rather than on the account's share. `devices.js` starts the mock and restates the fee from the account's net earnings (`restateFee`), so gross revenue is 2% above net as on a real account.
- **SealMiner states:** the bdminer API reports the power manager's state rather than a fault, so a simulated fault reads as `resume_failed` (a stopped miner needing an operator, counted as an error) and a sleeping miner reads as `suspended` at 0 W, where the simulation idles it at 20 W.
- **Stale registrations:** renaming a worker or a device leaves the old binding in the Kernel's saved registry, and the Kernel then rejects the new one. Stop the stack and move `dev/.mdk/kernel` aside to reset it.
- **Fleet size:** the 800 mock device servers and the workers that read them run on one machine. Measured on a 4-core, 8 GiB dev container: the mocks take about 310 MiB and `mdk run` about 780 MiB, a clean boot reaches a fully seeded 400-day history in 21 s, and an on-demand refresh pulls all 800 devices in about 9 s against a 60 s sample interval.
