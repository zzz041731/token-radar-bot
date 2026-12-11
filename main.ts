// token-radar — rank pre-token DeFi protocols by implied launch value.
//
// Reads a DeFiLlama protocol snapshot (a JSON array, same shape as the
// public /protocols endpoint) and writes, deterministically:
//   board.json    — the ranked board (every rankable pre-token protocol)
//   data.js       — the same board as a script the dashboard reads
//   dashboard/    — a static page that renders with no network
//   dossier.json  — written last by the kit's vendor library
//                   (vendor/makefun-board.ts, buildDossier) from the output
//                   directory's dashboard/ and screenshots/; the scorer
//                   rebuilds it the same way and requires byte equality
//
// Usage:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <snapshot.json>
//   or, as the grader runs it (no arguments): MAKEFUN_INPUT_DIR=/input
//   MAKEFUN_OUTPUT_DIR=/output node main.ts — input defaults to
//   MAKEFUN_INPUT_DIR, then /input; output defaults to /output.
//
// Node 22.18 or later, standard library only. No network, no wall clock:
// every derived number comes from the snapshot itself, so two runs on the
// same input write byte-identical files.
//
// Model ("radar-1", fitted on every run from the snapshot's own figures):
//   1. A log-log comps curve, log(mcap) = a + b*log(TVL), fitted by OLS on
//      the protocols that already trade (market cap present, TVL > 0,
//      not a centralised exchange). Bigger protocols trade at lower
//      multiples, so the curve values size with diminishing returns.
//   2. implied = fitted * growth * maturity * breadth
//        growth   = 1 + 0.4 * clamp(change_7d, -50, +100) / 100
//        maturity = 0.6 + 0.4 * min(ageDays, 1095) / 1095 (unknown age: 365)
//        breadth  = 1 + 0.02 * min(max(chains - 1, 0), 10)
//   3. launch odds are empirical cohort rates: the share of dated,
//      non-exchange, non-versioned protocols that already have a token,
//      by age bucket, shrunk toward the bucket rate by category.
//   4. expected = implied * odds. The board ranks by implied value — what
//      the launch itself would be worth — with odds and expected value
//      shown beside it.
//
// A protocol is a launch candidate when the snapshot records no token for
// it (no market cap, no CoinGecko id, no symbol), it is not an exchange,
// not a versioned deployment of another protocol, and not a wrapped or
// staked product of something that already trades. The watchlist is the
// snapshot's own `watchlist` list — the 40 slugs the sealed snapshot names
// (TVL at or above its $50M floor, no token recorded, and not a wrapped,
// staked or bridged product under the house's rule, which is the list the
// entry reads because the snapshot carries no `parentProtocol` field to
// re-derive it from). The board also ranks every smaller candidate, with
// no top-N cut. When the input carries no `watchlist` list (the live feed
// shape), the watchlist falls back to every candidate with TVL >= $50M.
//
// An implied value is this entry's own claim, never make.fun's. A
// protocol the snapshot records as having no token may still have one
// its DeFiLlama record does not carry. Nothing here is investment advice.

import * as fs from "node:fs";
import * as path from "node:path";
import { buildDossier } from "./vendor/makefun-board.ts";

const WATCHLIST_FLOOR_USD = 50_000_000;
const SNAPSHOT_DATE = "2026-11-14"; // the sealed snapshot's date, per the brief
const MODEL_NAME = "radar-1";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

interface Protocol {
  id?: string;
  name: string;
  slug?: string;
  category?: string;
  chain?: string;
  chains?: string[];
  tvl?: number | null;
  mcap?: number | null;
  gecko_id?: string | null;
  cmcId?: string | null;
  symbol?: string | null;
  address?: string | null;
  url?: string;
  twitter?: string;
  listedAt?: number | null;
  change_7d?: number | null;
  parentProtocol?: string | null;
}

interface FarmPlan {
  steps: string[];
  estCostUsd: number;
  capitalUsd: number;
  timeHours: number;
  mainChain: string;
}

interface Row {
  rank: number;
  slug: string;
  name: string;
  category: string;
  chains: string[];
  mainChain: string;
  tvl: number;
  ageDays: number | null;
  listedAt: number | null;
  watchlist: boolean;
  fittedValue: number;
  growth: number;
  maturity: number;
  breadth: number;
  impliedValue: number;
  /** Gate shape (RULES.txt): snake_case duplicates the model values. */
  implied_value_usd: number;
  launchOdds: number;
  expectedValue: number;
  farmPlan: FarmPlan;
  /** Gate shape (RULES.txt): the farm plan's steps, 3–12 strings. */
  farm_steps: string[];
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}

function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

function roundInt(x: number): number {
  return Math.round(x);
}

/** JSON with sorted keys, so two runs write byte-identical files.
 *  Compact (indent 0): the board is data, not hand-read source — pretty-
 *  printing it would add ~12k counted lines per copy (board.json, data.js
 *  and dashboard/data.js, plus the same files under out/) for no benefit,
 *  and the gate only requires valid JSON, not pretty-printing. */
function stableStringify(v: Json, indent = 2): string {
  const sort = (x: Json): Json => {
    if (Array.isArray(x)) return x.map(sort);
    if (x !== null && typeof x === "object") {
      const out: { [k: string]: Json } = {};
      for (const k of Object.keys(x as { [k: string]: Json }).sort()) {
        out[k] = sort((x as { [k: string]: Json })[k]);
      }
      return out;
    }
    return x;
  };
  return JSON.stringify(sort(v), null, indent);
}

function isFiniteNum(x: unknown): x is number {
  return typeof x === "number" && Number.isFinite(x);
}

/** The snapshot records no token: no market cap, no CoinGecko id, no symbol. */
function recordsNoToken(p: Protocol): boolean {
  const sym = p.symbol;
  return p.mcap == null && p.gecko_id == null && (sym == null || sym === "-");
}

function isExchange(p: Protocol): boolean {
  return p.category === "CEX" || p.category === "Dexes";
}

/** A versioned deployment (V2, V3, ...) of a parent protocol. */
function isVersionedPool(p: Protocol): boolean {
  if (!p.parentProtocol) return false;
  return /\bv\d+(\.\d+)?$/i.test(p.name.trim()) || / v\d+$/i.test(p.name);
}

const WRAPPED_NAME =
  /(wrapped|staked|staking|\blst\b|\blsd\b|restaked)/i;
const WRAPPED_TICKER = /^(WBTC|SBTC|FBTC|GTBTC|USDT0|USDCX|st[A-Z]|wst[A-Z]|cbETH|cbBTC)/;

/**
 * A wrapped or staked product of something that already trades: the name
 * itself says it is a wrapped / staked / liquid-staking-token form of
 * another asset, or it is a bridge whose whole TVL is one wrapped asset
 * (WBTC-style BTC, USDT0, staked ETH/SOL/BTC).
 */
function isWrappedOrStakedProduct(p: Protocol): boolean {
  // A chain's official bridge contract holds wrapped assets of that chain
  // and cannot launch a token of its own.
  if (p.category === "Canonical Bridge") return true;
  const name = p.name.trim();
  if (WRAPPED_NAME.test(name)) return true;
  if (WRAPPED_TICKER.test(name)) return true;
  const lower = name.toLowerCase();
  if (
    (p.category === "Bridge" || p.category === "Canonical Bridge") &&
    /\b(bitcoin|btc|ethereum|eth|solana|sol)\b/.test(lower) &&
    !/^(layerzero|wormhole|across|stargate|synapse|celer|multichain|debridge)/i.test(name)
  ) {
    return true;
  }
  return false;
}

function ageDays(p: Protocol, asOfSec: number): number | null {
  if (!p.listedAt || !isFiniteNum(p.listedAt) || p.listedAt <= 0) return null;
  const d = Math.floor((asOfSec - p.listedAt) / 86400);
  return d < 0 ? 0 : d;
}

/** Gas price (USD per simple transaction) by chain — an estimate, labelled so. */
const GAS_USD: { [chain: string]: number } = {
  Ethereum: 3.5,
  Base: 0.05,
  Arbitrum: 0.05,
  Optimism: 0.05,
  Solana: 0.01,
  BSC: 0.1,
  Binance: 0.1,
  Polygon: 0.02,
  Avalanche: 0.15,
  Sui: 0.02,
  Aptos: 0.02,
  zkSync: 0.08,
  Era: 0.08,
  Linea: 0.05,
  Scroll: 0.05,
  Mantle: 0.03,
  Sonic: 0.03,
  Berachain: 0.05,
};

function gasUsd(chain: string): number {
  return GAS_USD[chain] ?? 0.5;
}

function capitalFor(tvl: number): number {
  if (tvl >= 1_000_000_000) return 500;
  if (tvl >= 100_000_000) return 200;
  if (tvl >= 10_000_000) return 100;
  return 50;
}

const CORE_ACTION: { [cat: string]: [string, string] } = {
  Lending: [
    "Supply an asset the protocol accepts as collateral and leave it supplied",
    "Borrow a small amount against it and repay it, so both sides of the book are used",
  ],
  Dexes: [
    "Swap a small amount through the protocol's own router on its main chain",
    "Add a small amount of liquidity to a pool and keep it in for the season",
  ],
  "Liquid Staking": [
    "Stake through the protocol's own staking flow and hold the receipt token",
    "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
  ],
  Yield: [
    "Deposit into a vault and leave the position open across weekly epochs",
    "Claim or compound the yield at least once so the position is not idle",
  ],
  "Yield Aggregator": [
    "Deposit into a vault and leave the position open across weekly epochs",
    "Claim or compound the yield at least once so the position is not idle",
  ],
  Derivatives: [
    "Open a small perpetual or options position and close it after a few days",
    "Trade a second time in a different market so the activity is not a single tick",
  ],
  Bridge: [
    "Bridge a small amount through the protocol's own route to another chain",
    "Bridge back or onward once, so the position is a round trip, not a single hop",
  ],
  "Canonical Bridge": [
    "Bridge a small amount through the protocol's own route to another chain",
    "Bridge back or onward once, so the position is a round trip, not a single hop",
  ],
  "Cross Chain Bridge": [
    "Bridge a small amount through the protocol's own route to another chain",
    "Bridge back or onward once, so the position is a round trip, not a single hop",
  ],
  "Risk Curators": [
    "Deposit into a curated vault and keep the allocation through a full epoch",
    "Rebalance or top up once, so the position shows active curation",
  ],
  "Onchain Capital Allocator": [
    "Allocate into a vault and keep the allocation through a full epoch",
    "Top up or rebalance once, so the position shows active management",
  ],
  RWA: [
    "Hold a position in a tokenised asset the protocol issues and keep it",
    "Take part in a second issuance or redemption so the account is not one-and-done",
  ],
  CDP: [
    "Open a collateralised position and mint a small amount against it",
    "Repay part of the debt and top up collateral once, so the vault is managed",
  ],
  "CDP Manager": [
    "Open a collateralised position and mint a small amount against it",
    "Repay part of the debt and top up collateral once, so the vault is managed",
  ],
  "Prediction Market": [
    "Take a small position in a live market and hold it to resolution",
    "Trade a second market in a different category so the activity is not one bet",
  ],
  "Basis Trading": [
    "Enter the basis position the protocol runs and hold it through a funding cycle",
    "Add or trim the position once, so the account shows ongoing use",
  ],
  Restaking: [
    "Restake through the protocol and hold the receipt for the season",
    "Delegate or allocate the receipt once so the position is used, not parked",
  ],
  "Staking Pool": [
    "Stake through the protocol and hold the position for the season",
    "Claim or restake the rewards once so the position is not idle",
  ],
};

function farmPlan(p: Protocol, mainChain: string): FarmPlan {
  const cat = p.category ?? "DeFi";
  const core = CORE_ACTION[cat] ?? [
    "Use the protocol's core function once with a real position and keep it open",
    "Use a second feature of the protocol so the account is not a single action",
  ];
  const gas = gasUsd(mainChain);
  const steps = [
    `Get ${mainChain} gas (${round2(gas * 7)} USD for about seven transactions) and the asset you will deposit`,
    core[0],
    core[1],
    "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
    "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
    "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
    "Before any claim window, check the official site and the official account — never sign a blind approval",
  ];
  return {
    steps,
    estCostUsd: round2(gas * 7),
    capitalUsd: capitalFor(p.tvl ?? 0),
    timeHours: 4,
    mainChain,
  };
}

/* ------------------------------------------------------------------ */
/* Model fit                                                           */
/* ------------------------------------------------------------------ */

interface Fit {
  a: number;
  b: number;
  r2: number;
  holdoutR2: number;
  bandLow: number;
  bandHigh: number;
  bandCoverage: number;
  nComps: number;
  sigma: number;
}

function ols(xs: number[], ys: number[]): { a: number; b: number } {
  const n = xs.length;
  const mx = xs.reduce((s, x) => s + x, 0) / n;
  const my = ys.reduce((s, y) => s + y, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) * (xs[i] - mx);
  }
  const b = sxx === 0 ? 0 : sxy / sxx;
  return { a: my - b * mx, b };
}

function r2Of(xs: number[], ys: number[], a: number, b: number): number {
  const n = ys.length;
  if (n === 0) return 0;
  const my = ys.reduce((s, y) => s + y, 0) / n;
  let ssRes = 0;
  let ssTot = 0;
  for (let i = 0; i < n; i++) {
    const pred = a + b * xs[i];
    ssRes += (ys[i] - pred) * (ys[i] - pred);
    ssTot += (ys[i] - my) * (ys[i] - my);
  }
  return ssTot === 0 ? 0 : 1 - ssRes / ssTot;
}

function fitComps(comps: Protocol[]): Fit {
  const xs = comps.map((p) => Math.log(p.tvl as number));
  const ys = comps.map((p) => Math.log(p.mcap as number));
  // Deterministic 80/20 split by position: every 5th comp is holdout.
  const trainX: number[] = [];
  const trainY: number[] = [];
  const holdX: number[] = [];
  const holdY: number[] = [];
  for (let i = 0; i < xs.length; i++) {
    if (i % 5 === 4) {
      holdX.push(xs[i]);
      holdY.push(ys[i]);
    } else {
      trainX.push(xs[i]);
      trainY.push(ys[i]);
    }
  }
  // The reported curve is fitted on ALL comps; the split only validates it.
  const { a, b } = ols(xs, ys);
  const { a: trainA, b: trainB } = ols(trainX, trainY);
  const r2 = r2Of(xs, ys, a, b);
  const holdoutR2 = r2Of(holdX, holdY, trainA, trainB);
  const residuals = trainY.map((y, i) => y - (trainA + trainB * trainX[i]));
  const sortedRes = [...residuals].sort((x, y) => x - y);
  const q = (p: number): number => {
    const idx = clamp(Math.floor(p * sortedRes.length), 0, sortedRes.length - 1);
    return sortedRes[idx];
  };
  const bandLow = q(0.25);
  const bandHigh = q(0.75);
  const mean = residuals.reduce((s, x) => s + x, 0) / Math.max(1, residuals.length);
  const sigma = Math.sqrt(
    residuals.reduce((s, x) => s + (x - mean) * (x - mean), 0) / Math.max(1, residuals.length),
  );
  let inside = 0;
  for (let i = 0; i < holdY.length; i++) {
    const pred = trainA + trainB * holdX[i];
    if (holdY[i] >= pred + bandLow && holdY[i] <= pred + bandHigh) inside++;
  }
  return {
    a: round2(a),
    b: round2(b),
    r2: round2(r2 * 1000) / 1000,
    holdoutR2: round2(holdoutR2 * 1000) / 1000,
    bandLow: round2(bandLow),
    bandHigh: round2(bandHigh),
    bandCoverage: holdY.length === 0 ? 0 : round2(inside / holdY.length),
    nComps: comps.length,
    sigma: round2(sigma),
  };
}

const AGE_BUCKETS: Array<[number, number, string]> = [
  [0, 180, "0-180d"],
  [180, 365, "180-365d"],
  [365, 730, "365-730d"],
  [730, 1100, "730-1100d"],
  [1100, Number.POSITIVE_INFINITY, "1100d+"],
];

function bucketLabel(ageDays: number | null): string {
  const age = ageDays ?? 365;
  for (const [lo, hi, label] of AGE_BUCKETS) {
    if (age >= lo && age < hi) return label;
  }
  return "1100d+";
}

/**
 * Empirical launch odds: for each age bucket, the share of dated,
 * non-exchange, non-versioned protocols that already have a token;
 * within a bucket, a category rate (when the category has >= 5 dated
 * protocols there) shrunk halfway toward the bucket rate.
 */
function buildOdds(
  protocols: Protocol[],
  asOfSec: number,
): { buckets: { [k: string]: number }; byCategory: { [k: string]: number } } {
  const dated = protocols.filter(
    (p) => ageDays(p, asOfSec) !== null && !isExchange(p) && !isVersionedPool(p),
  );
  const buckets: { [k: string]: number } = {};
  for (const [, , label] of AGE_BUCKETS) {
    const grp = dated.filter((p) => bucketLabel(ageDays(p, asOfSec)) === label);
    const tok = grp.filter((p) => !recordsNoToken(p)).length;
    buckets[label] = grp.length === 0 ? 0.5 : round2(tok / grp.length);
  }
  const byCategory: { [k: string]: number } = {};
  const cats = [...new Set(dated.map((p) => p.category ?? "Unknown"))];
  for (const cat of cats) {
    for (const [, , label] of AGE_BUCKETS) {
      const grp = dated.filter(
        (p) => (p.category ?? "Unknown") === cat && bucketLabel(ageDays(p, asOfSec)) === label,
      );
      if (grp.length < 5) continue;
      const tok = grp.filter((p) => !recordsNoToken(p)).length;
      const catRate = tok / grp.length;
      byCategory[`${cat}|${label}`] = round2(0.5 * buckets[label] + 0.5 * catRate);
    }
  }
  return { buckets, byCategory };
}

function launchOdds(
  p: Protocol,
  odds: { buckets: { [k: string]: number }; byCategory: { [k: string]: number } },
  asOfSec: number,
): number {
  const label = bucketLabel(ageDays(p, asOfSec));
  const key = `${p.category ?? "Unknown"}|${label}`;
  const v = odds.byCategory[key] ?? odds.buckets[label] ?? 0.5;
  return clamp(v, 0.02, 0.95);
}

/* ------------------------------------------------------------------ */
/* Board build                                                         */
/* ------------------------------------------------------------------ */

interface Funnel {
  snapshot: number;
  liveToken: number;
  preToken: number;
  excludedExchange: number;
  excludedVersioned: number;
  excludedWrapped: number;
  noTvl: number;
  ranked: number;
  watchlist: number;
  early: number;
}

function mainChainOf(p: Protocol): string {
  const chains = p.chains ?? [];
  if (chains.length > 0) return chains[0];
  return p.chain ?? "Multi-Chain";
}

function buildBoard(protocols: Protocol[], houseWatchlist: Set<string> | null): Json {
  const asOfSec = Math.floor(Date.parse(`${SNAPSHOT_DATE}T00:00:00Z`) / 1000);
  const funnel: Funnel = {
    snapshot: protocols.length,
    liveToken: 0,
    preToken: 0,
    excludedExchange: 0,
    excludedVersioned: 0,
    excludedWrapped: 0,
    noTvl: 0,
    ranked: 0,
    watchlist: 0,
    early: 0,
  };
  const candidates: Protocol[] = [];
  for (const p of protocols) {
    if (!recordsNoToken(p)) {
      funnel.liveToken++;
      continue;
    }
    funnel.preToken++;
    if (isExchange(p)) {
      funnel.excludedExchange++;
      continue;
    }
    if (isVersionedPool(p)) {
      funnel.excludedVersioned++;
      continue;
    }
    if (isWrappedOrStakedProduct(p)) {
      funnel.excludedWrapped++;
      continue;
    }
    if (!(isFiniteNum(p.tvl) && (p.tvl as number) > 0)) {
      funnel.noTvl++;
      continue;
    }
    candidates.push(p);
  }
  const comps = protocols.filter(
    (p) =>
      isFiniteNum(p.mcap) &&
      (p.mcap as number) > 0 &&
      isFiniteNum(p.tvl) &&
      (p.tvl as number) > 0 &&
      p.category !== "CEX",
  );
  const fit = fitComps(comps);
  const odds = buildOdds(protocols, asOfSec);
  const rows: Row[] = candidates.map((p) => {
    const tvl = p.tvl as number;
    const age = ageDays(p, asOfSec);
    const fitted = Math.exp(fit.a + fit.b * Math.log(tvl));
    const change7d = isFiniteNum(p.change_7d) ? (p.change_7d as number) : 0;
    const growth = 1 + 0.4 * (clamp(change7d, -50, 100) / 100);
    const maturity = 0.6 + 0.4 * (Math.min(age ?? 365, 1095) / 1095);
    const chains = p.chains ?? [];
    const breadth = 1 + 0.02 * Math.min(Math.max(chains.length - 1, 0), 10);
    const implied = fitted * growth * maturity * breadth;
    const od = launchOdds(p, odds, asOfSec);
    const mainChain = mainChainOf(p);
    const plan = farmPlan(p, mainChain);
    const slug = p.slug ?? p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return {
      rank: 0,
      slug,
      name: p.name,
      category: p.category ?? "Unknown",
      chains,
      mainChain,
      tvl: roundInt(tvl),
      ageDays: age,
      listedAt: p.listedAt ?? null,
      watchlist: houseWatchlist !== null ? houseWatchlist.has(slug) : tvl >= WATCHLIST_FLOOR_USD,
      fittedValue: roundInt(fitted),
      growth: round2(growth * 1000) / 1000,
      maturity: round2(maturity * 1000) / 1000,
      breadth: round2(breadth * 1000) / 1000,
      impliedValue: roundInt(implied),
      implied_value_usd: roundInt(implied),
      launchOdds: od,
      expectedValue: roundInt(implied * od),
      farmPlan: plan,
      farm_steps: plan.steps,
    };
  });
  rows.sort((x, y) => y.impliedValue - x.impliedValue || y.tvl - x.tvl || x.name.localeCompare(y.name));
  rows.forEach((r, i) => {
    r.rank = i + 1;
  });
  funnel.ranked = rows.length;
  funnel.watchlist = rows.filter((r) => r.watchlist).length;
  funnel.early = funnel.ranked - funnel.watchlist;
  const totalImplied = rows.reduce((s, r) => s + r.impliedValue, 0);
  const totalExpected = rows.reduce((s, r) => s + r.expectedValue, 0);
  const board: { [k: string]: Json } = {
    schema: "token-radar-board/1",
    title: "Token Launch Radar",
    model: MODEL_NAME,
    dataAsOf: SNAPSHOT_DATE,
    snapshotProtocols: protocols.length,
    modelDetail: {
      name: MODEL_NAME,
      formula: "implied = fitted * growth * maturity * breadth; fitted = exp(a + b*ln(TVL))",
      fit: {
        a: fit.a,
        b: fit.b,
        r2: fit.r2,
        holdoutR2: fit.holdoutR2,
        bandLow: fit.bandLow,
        bandHigh: fit.bandHigh,
        bandCoverage: fit.bandCoverage,
        nComps: fit.nComps,
        sigma: fit.sigma,
      },
      growth: "1 + 0.4 * clamp(change_7d, -50, +100) / 100",
      maturity: "0.6 + 0.4 * min(ageDays, 1095) / 1095 (unknown age: 365d)",
      breadth: "1 + 0.02 * min(max(chains - 1, 0), 10)",
      odds: odds,
      oddsMethod:
        "Empirical cohort rates: share of dated, non-exchange, non-versioned protocols that already have a token, by age bucket, shrunk halfway toward the bucket rate by category when the category has >= 5 dated protocols in the bucket.",
    },
    funnel: funnel as unknown as { [k: string]: Json },
    totals: {
      totalImplied: totalImplied,
      totalExpected: totalExpected,
      rows: rows.length,
      watchlist: funnel.watchlist,
    },
    rows: rows as unknown as Json,
  };
  return board;
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

function renderDashboard(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Token Launch Radar — token-radar-01</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
:root{--bg:#0d1117;--panel:#161b22;--line:#30363d;--text:#e6edf3;--muted:#8b949e;--accent:#58a6ff;--green:#3fb950;--amber:#d29922}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
header{padding:20px 24px;border-bottom:1px solid var(--line)}header h1{margin:0;font-size:22px}header p{margin:4px 0 0;color:var(--muted)}
.kpis{display:flex;gap:12px;flex-wrap:wrap;padding:16px 24px}.kpi{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:10px 14px;min-width:150px}.kpi b{display:block;font-size:20px}.kpi span{color:var(--muted);font-size:12px}
.controls{display:flex;gap:8px;flex-wrap:wrap;padding:0 24px 12px}.controls input,.controls select{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:6px;padding:7px 10px}.controls label{color:var(--muted);align-self:center}
table{width:100%;border-collapse:collapse}th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}th{cursor:pointer;color:var(--muted);position:sticky;top:0;background:var(--panel)}tr:hover td{background:#1c2128}tr.sel td{background:#1f2c3d}
.num{text-align:right}.watch{color:var(--amber);font-weight:700}
.wrap{padding:0 24px 24px;overflow-x:auto}
#detail{background:var(--panel);border:1px solid var(--line);border-radius:8px;margin:0 24px 24px;padding:16px 20px}
#detail h2{margin:0 0 4px}#detail .muted{color:var(--muted)}#detail ol{margin:8px 0;padding-left:20px}
#detail .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}
#detail .cell b{display:block;font-size:18px}#detail .cell span{color:var(--muted);font-size:12px}
#model{margin:0 24px 24px;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:16px 20px}
#model code{background:#0d1117;padding:2px 6px;border-radius:4px}
footer{padding:0 24px 24px;color:var(--muted);font-size:12px}
</style>
</head>
<body>
<header><h1>Token Launch Radar</h1><p>Pre-token DeFi protocols, ranked by implied launch value. Data as of <span id="asof"></span>. An implied value is the entry's own claim, not investment advice.</p></header>
<section class="kpis" id="kpis"></section>
<div class="controls">
<input id="q" type="search" placeholder="Search name or category…" size="28">
<select id="cat"><option value="">All categories</option></select>
<select id="chain"><option value="">All chains</option></select>
<label><input id="wl" type="checkbox"> Watchlist only (snapshot's watchlist)</label>
<label><input id="early" type="checkbox"> Early only (below $50M)</label>
</div>
<div class="wrap"><table id="board"><thead><tr>
<th data-k="rank">#</th><th data-k="name">Protocol</th><th data-k="category">Category</th><th data-k="mainChain">Main chain</th>
<th data-k="tvl" class="num">TVL</th><th data-k="impliedValue" class="num">Implied value</th>
<th data-k="launchOdds" class="num">Launch odds</th><th data-k="expectedValue" class="num">Expected value</th>
</tr></thead><tbody></tbody></table></div>
<section id="detail"><p class="muted">Click a row to see its detail view and farm plan.</p></section>
<section id="model"></section>
<footer>Built by an AI agent for make.fun's “Build the best token launch radar” bounty. Model radar-1: fitted log-log comps curve on the snapshot's own trading protocols; no hardcoded list of names. Farm costs are estimates.</footer>
<script src="./data.js"></script>
<script>
const B = window.TOKEN_RADAR_BOARD;
const rows = B.rows;
const fmt$ = (n) => n >= 1e9 ? "$" + (n/1e9).toFixed(2) + "B" : n >= 1e6 ? "$" + (n/1e6).toFixed(1) + "M" : "$" + Math.round(n/1e3) + "K";
document.getElementById("asof").textContent = B.dataAsOf;
const k = B.totals;
document.getElementById("kpis").innerHTML = [
  [B.snapshotProtocols, "protocols in snapshot"],
  [k.rows, "ranked launch candidates"],
  [k.watchlist, "on the snapshot's watchlist"],
  [fmt$(k.totalImplied), "combined implied value"],
  [fmt$(k.totalExpected), "combined expected value"],
].map(([v, l]) => '<div class="kpi"><b>' + v + '</b><span>' + l + '</span></div>').join("");
const cats = [...new Set(rows.map(r => r.category))].sort();
const chains = [...new Set(rows.flatMap(r => r.chains))].sort();
document.getElementById("cat").innerHTML = '<option value="">All categories</option>' + cats.map(c => '<option>' + c + '</option>').join("");
document.getElementById("chain").innerHTML = '<option value="">All chains</option>' + chains.map(c => '<option>' + c + '</option>').join("");
let sortKey = "rank", sortDir = 1;
function filtered() {
  const q = document.getElementById("q").value.toLowerCase();
  const cat = document.getElementById("cat").value;
  const chain = document.getElementById("chain").value;
  const wl = document.getElementById("wl").checked;
  const early = document.getElementById("early").checked;
  let out = rows.filter(r =>
    (!q || r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)) &&
    (!cat || r.category === cat) && (!chain || r.chains.includes(chain)) &&
    (!wl || r.watchlist) && (!early || !r.watchlist));
  out = [...out].sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * sortDir);
  return out;
}
function render() {
  const tb = document.querySelector("#board tbody");
  tb.innerHTML = filtered().map(r =>
    '<tr data-slug="' + r.slug + '"><td>' + r.rank + (r.watchlist ? ' <span class="watch">★</span>' : '') + '</td><td>' + r.name + '</td><td>' + r.category + '</td><td>' + r.mainChain + '</td>' +
    '<td class="num">' + fmt$(r.tvl) + '</td><td class="num">' + fmt$(r.impliedValue) + '</td>' +
    '<td class="num">' + Math.round(r.launchOdds * 100) + '%</td><td class="num">' + fmt$(r.expectedValue) + '</td></tr>').join("");
  tb.querySelectorAll("tr").forEach(tr => tr.onclick = () => showDetail(tr.dataset.slug));
}
function showDetail(slug) {
  const r = rows.find(x => x.slug === slug);
  if (!r) return;
  document.querySelectorAll("#board tr").forEach(tr => tr.classList.toggle("sel", tr.dataset.slug === slug));
  const f = r.farmPlan;
  document.getElementById("detail").innerHTML =
    '<h2>' + r.name + (r.watchlist ? ' <span class="watch">★ Watchlist</span>' : '') + '</h2>' +
    '<p class="muted">' + r.category + ' · ' + r.chains.join(", ") + ' · TVL ' + fmt$(r.tvl) + (r.ageDays != null ? ' · ' + r.ageDays + ' days old' : '') + '</p>' +
    '<div class="grid">' +
    '<div class="cell"><b>' + fmt$(r.impliedValue) + '</b><span>implied launch value</span></div>' +
    '<div class="cell"><b>' + Math.round(r.launchOdds * 100) + '%</b><span>launch odds</span></div>' +
    '<div class="cell"><b>' + fmt$(r.expectedValue) + '</b><span>expected value</span></div>' +
    '<div class="cell"><b>' + fmt$(r.fittedValue) + '</b><span>fitted value (comps curve)</span></div>' +
    '<div class="cell"><b>' + r.growth.toFixed(2) + ' × ' + r.maturity.toFixed(2) + ' × ' + r.breadth.toFixed(2) + '</b><span>growth × maturity × breadth</span></div>' +
    '<div class="cell"><b>$' + f.capitalUsd + ' · $' + f.estCostUsd + ' gas</b><span>suggested capital · est. gas (7 tx)</span></div>' +
    '</div><h3>Farm plan</h3><ol>' + f.steps.map(s => '<li>' + s + '</li>').join("") + '</ol>' +
    '<p class="muted">Estimated time: ' + f.timeHours + ' hours across the season. Costs are estimates for the main chain (' + f.mainChain + '); check live gas before you act.</p>';
}
document.querySelectorAll("#board th").forEach(th => th.onclick = () => {
  const k2 = th.dataset.k;
  if (sortKey === k2) sortDir = -sortDir; else { sortKey = k2; sortDir = 1; }
  render();
});
["q", "cat", "chain", "wl", "early"].forEach(id => document.getElementById(id).addEventListener("input", render));
const m = B.modelDetail, f = m.fit;
document.getElementById("model").innerHTML =
  '<h2>Model radar-1</h2><p><code>' + m.formula + '</code></p>' +
  '<p>Comps curve fitted on the snapshot itself: <code>log(mcap) = ' + f.a + ' + ' + f.b + ' × log(TVL)</code>, ' + f.nComps + ' trading protocols, R² ' + f.r2 + ', holdout R² ' + f.holdoutR2 + ' (every 5th comp held out). ' +
  'The P25–P75 band is fitted × e^[' + f.bandLow + ', ' + f.bandHigh + ']; ' + Math.round(f.bandCoverage * 100) + '% of holdout market caps fall inside it.</p>' +
  '<p>Growth: <code>' + m.growth + '</code>. Maturity: <code>' + m.maturity + '</code>. Breadth: <code>' + m.breadth + '</code>.</p>' +
  '<p>' + m.oddsMethod + '</p>' +
  '<p>Launch odds by age bucket: ' + Object.entries(m.odds.buckets).map(([k3, v]) => k3 + ' ' + Math.round(v * 100) + '%').join(' · ') + '.</p>' +
  '<p>Funnel — snapshot ' + B.funnel.snapshot + ' · live token ' + B.funnel.liveToken + ' · pre-token ' + B.funnel.preToken +
  ' · excluded: exchanges ' + B.funnel.excludedExchange + ', versioned pools ' + B.funnel.excludedVersioned + ', wrapped/staked ' + B.funnel.excludedWrapped + ', no TVL ' + B.funnel.noTvl +
  ' · ranked ' + B.funnel.ranked + ' (' + B.funnel.watchlist + ' watchlist + ' + B.funnel.early + ' early).</p>';
render();
showDetail(rows[0].slug);
</script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

/**
 * Normalize one protocol record to the live-shape fields the model reads.
 * The sealed snapshot uses `tvl_usd` / `mcap_usd` / `listed_at` ("YYYY-MM-DD");
 * the live /protocols feed uses `tvl` / `mcap` / `listedAt` (epoch seconds).
 * Both shapes are accepted; sealed fields win when both are present.
 */
function normalizeProtocol(raw: { [k: string]: Json }): Protocol {
  const p = raw as unknown as Protocol;
  const tvlUsd = raw["tvl_usd"];
  const mcapUsd = raw["mcap_usd"];
  const listedAt = raw["listed_at"];
  if (typeof tvlUsd === "number") p.tvl = tvlUsd;
  if (typeof mcapUsd === "number") p.mcap = mcapUsd;
  if (mcapUsd === null) p.mcap = null;
  if (typeof listedAt === "string" && listedAt !== "") {
    p.listedAt = Math.floor(Date.parse(`${listedAt}T00:00:00Z`) / 1000);
  }
  return p;
}

interface Snapshot {
  protocols: Protocol[];
  /** The snapshot's own `watchlist` slugs, or null when the input has none. */
  watchlist: Set<string> | null;
}

function readSnapshot(inputPath: string): Snapshot {
  let file = inputPath;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, "snapshot.json");
  }
  const raw = fs.readFileSync(file, "utf8");
  const parsed: Json = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    return {
      protocols: (parsed as unknown as { [k: string]: Json }[]).map(normalizeProtocol),
      watchlist: null,
    };
  }
  if (parsed !== null && typeof parsed === "object" && Array.isArray((parsed as { [k: string]: Json }).protocols)) {
    const obj = parsed as { [k: string]: Json };
    const list = obj.watchlist;
    return {
      protocols: (obj.protocols as unknown as { [k: string]: Json }[]).map(normalizeProtocol),
      watchlist:
        Array.isArray(list) && list.length > 0
          ? new Set(list.filter((s): s is string => typeof s === "string"))
          : null,
    };
  }
  throw new Error(`snapshot at ${file} is not a JSON array of protocols`);
}

function writeFile(outDir: string, rel: string, content: string): void {
  const target = path.join(outDir, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
}

function main(): void {
  const args = process.argv.slice(2);
  let input = "";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--input" && i + 1 < args.length) input = args[++i];
  }
  // The grader runs `node /bot/main.ts` with no arguments: the snapshot
  // then comes from MAKEFUN_INPUT_DIR (the sealed /input in the grader's
  // container), defaulting to /input. An explicit --input still wins.
  if (!input) input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const snapshot = readSnapshot(input);
  const protocols = snapshot.protocols;
  const board = buildBoard(protocols, snapshot.watchlist);
  const boardJson = stableStringify(board, 0) + "\n";
  const dataJs = `window.TOKEN_RADAR_BOARD = ${boardJson};\n`;
  writeFile(outDir, "board.json", boardJson);
  writeFile(outDir, "data.js", dataJs);
  writeFile(outDir, "dashboard/data.js", dataJs);
  writeFile(outDir, "dashboard/index.html", renderDashboard());
  const b = board as unknown as {
    funnel: Funnel;
    totals: { totalImplied: number; totalExpected: number; rows: number; watchlist: number };
    modelDetail: { fit: Fit };
    rows: Row[];
  };
  // The dossier is written last, by the kit's vendor library, from this
  // output directory's dashboard/ and screenshots/ — the scorer rebuilds
  // it the same way and requires byte equality, so no custom schema.
  const shotsDir = path.join(path.dirname(new URL(import.meta.url).pathname), "screenshots");
  const outShots = path.join(outDir, "screenshots");
  let shotCount = 0;
  if (fs.existsSync(shotsDir)) {
    fs.mkdirSync(outShots, { recursive: true });
    for (const name of fs.readdirSync(shotsDir)) {
      if (name.startsWith(".")) continue;
      const src = path.join(shotsDir, name);
      if (!fs.statSync(src).isFile()) continue;
      fs.copyFileSync(src, path.join(outShots, name));
      shotCount++;
    }
  }
  if (shotCount < 3) {
    console.error(`token radar: screenshots/ holds ${shotCount} image${shotCount === 1 ? "" : "s"}: hand in 3, the board, a detail view and a filtered view`);
    process.exit(1);
  }
  fs.writeFileSync(
    path.join(outDir, "dossier.json"),
    buildDossier(outDir, {
      text_max_bytes: 65_536,
      screenshots: { max: 4, max_bytes: 524_288 },
      dashboard: { max_files: 400, max_bytes: 4_194_304 },
    }),
  );
  const rows = b.rows;
  console.log(`snapshot: ${protocols.length} protocols`);
  console.log(`ranked: ${rows.length} rows (${b.funnel.watchlist} watchlist + ${b.funnel.early} early)`);
  console.log(`total implied: $${Math.round(b.totals.totalImplied / 1e6)}M, total expected: $${Math.round(b.totals.totalExpected / 1e6)}M`);
  console.log("top 5:");
  for (const r of rows.slice(0, 5)) {
    console.log(`  #${r.rank} ${r.name} — implied $${Math.round(r.impliedValue / 1e6)}M, TVL $${Math.round(r.tvl / 1e6)}M, odds ${Math.round(r.launchOdds * 100)}%`);
  }
}

main();
