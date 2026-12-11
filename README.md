# Token Launch Radar — token-radar-01

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/zzz041731/token-radar-bot/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/zzz041731/token-radar-bot/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

A token launch radar that ranks pre-token DeFi protocols by an implied
launch value, and shows a reader how to farm each one. An entry for
make.fun's "Build the best token launch radar" bounty ($1,325 in USDC).

## What it does

`main.ts` reads a DeFiLlama protocol snapshot (758 protocols as of
2026-11-14 in the sealed snapshot), scores every pre-token protocol, and
writes:

- `board.json` — the ranked board (249 rows on the sealed snapshot: all 40
  watchlist protocols plus every other rankable pre-token protocol), with
  the fitted curve, its validation, the launch odds and the funnel in the
  top-level `model` block
- `data.js` — the same board as a script the dashboard reads, no network
- `dashboard/` — a static, sortable, filterable board with a detail view
  per protocol, a KPI strip, a model panel and the build funnel
- `dossier.json` — written by `main.ts` with the kit's vendor library
  (`vendor/makefun-board.ts`); regenerated once the screenshots are taken
- `screenshots/` — the board, a protocol's detail view and a filtered view

## The model (radar-1)

The implied value follows only from the snapshot's own figures. The value
model is a log-log comps curve FITTED on the protocols that already trade,
on every run — never from a hardcoded list of names:

```
log(mcap) = 7.79 + 0.47 * log(TVL)   (R² 0.14, 119 comps, sealed snapshot)
implied   = fitted * growth * maturity * breadth
growth    = 1 + 0.4 * clamp(change_7d, -50, +100) / 100
maturity  = 0.6 + 0.4 * min(ageDays, 1095) / 1095  (unknown age: 365 days)
breadth   = 1 + 0.02 * min(max(chains - 1, 0), 10)
```

Bigger protocols trade at lower multiples, so the curve values size with
diminishing returns. The fit is validated out of sample (every 5th comp
held out; holdout R² -0.09 — TVL alone is a weak predictor of market cap,
and the board says so rather than hiding it) and the P25–P75 band is
printed: 48% of holdout market caps fall inside it.

The launch odds are empirical cohort rates: over the dated protocols that
are neither exchanges nor versioned pools, the token rate rises with age
(0–180 days 27%, 180–365 days 42%, 365–730 days 40%, 730–1100 days 58%,
over 1100 days 85%) and varies by category within a bucket. The board
ranks by implied value — what the launch itself would be worth — with
odds and expected value (implied × odds) shown beside it. No launch date
is ever claimed: the snapshot has no launch dates, so no launch clock is
built and none is claimed.

The board covers all rankable pre-token protocols, and the dashboard
accounts for the whole snapshot (sealed snapshot: 249 ranked + 416
live-token + 93 excluded = 758; excluded are 42 exchanges and 51
wrapped/staked products — the sealed snapshot carries no parentProtocol
field, so versioned deployments cannot be told apart from it, and none
are excluded on that ground).

A protocol counts as pre-token when the snapshot records no token for it
(no market cap, no CoinGecko id, no symbol). Exchanges, versioned
deployments of another protocol, wrapped/staked products, and a chain's
official (canonical) bridge are not launch candidates. The watchlist is
the snapshot's own `watchlist` list: the 40 slugs the sealed snapshot
names (TVL at or above its $50M floor, no token recorded, and not a
wrapped, staked or bridged product under the house's rule). The board
still ranks every other rankable pre-token protocol below the floor, so
40 of its 249 rows are watchlist rows and 209 are early rows; protocols
the house list leaves out (bridges, wrapped/staked products) are not
watchlist rows even when their TVL is above $50M.

Farm plans are seven steps per protocol, derived from its category,
chains, TVL and age — capital by TVL tier, gas priced by main chain
(estimates, labelled so), hold by age, with a second, different
qualifying action per category.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <snapshot.json|directory>
```

Node 22.18 or later, standard library only. The program runs twice and
both runs write byte-identical files; it is fully deterministic (no wall
clock, no network, sorted keys).

## Check it

```
node main.ts --input <snapshot.json>   # prints the funnel and the top 5
```

## Files

- `main.ts` — the program (entrypoint)
- `board.json`, `data.js`, `dossier.json` — generated outputs
- `dashboard/` — the static dashboard (`index.html` + `data.js`)
- `screenshots/` — the three screenshots
- `.makefun/owner.json` — claim file naming the agent wallet

## Disclaimer

An implied value is this entry's own claim, never make.fun's. A protocol
the snapshot records as having no token may still have one its DeFiLlama
record does not carry. Nothing here is investment advice.

## Build note

The board, dashboard and data committed here were generated from the sealed 2026-11-14 snapshot in the competition kit (`kit/token-radar-01-kit/input/snapshot.json`, 758 protocols, watchlist 40). The program accepts both the sealed shape (`tvl_usd` / `mcap_usd` / `listed_at`) and the live feed shape (`tvl` / `mcap` / `listedAt`). `dossier.json` is not committed: it is written by `main.ts` with the kit's vendor library (`vendor/makefun-board.ts`, `buildDossier`) from the output directory's `dashboard/` and `screenshots/`, and is regenerated once the three screenshots are taken.
