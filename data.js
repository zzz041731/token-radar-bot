window.TOKEN_RADAR_BOARD = {
  "dataAsOf": "2026-11-14",
  "funnel": {
    "early": 209,
    "excludedExchange": 42,
    "excludedVersioned": 0,
    "excludedWrapped": 51,
    "liveToken": 416,
    "noTvl": 0,
    "preToken": 342,
    "ranked": 249,
    "snapshot": 758,
    "watchlist": 40
  },
  "model": "radar-1",
  "modelDetail": {
    "breadth": "1 + 0.02 * min(max(chains - 1, 0), 10)",
    "fit": {
      "a": 7.79,
      "b": 0.47,
      "bandCoverage": 0.48,
      "bandHigh": 1.32,
      "bandLow": -1.09,
      "holdoutR2": -0.09095,
      "nComps": 119,
      "r2": 0.14338,
      "sigma": 2.14
    },
    "formula": "implied = fitted * growth * maturity * breadth; fitted = exp(a + b*ln(TVL))",
    "growth": "1 + 0.4 * clamp(change_7d, -50, +100) / 100",
    "maturity": "0.6 + 0.4 * min(ageDays, 1095) / 1095 (unknown age: 365d)",
    "name": "radar-1",
    "odds": {
      "buckets": {
        "0-180d": 0.27,
        "1100d+": 0.85,
        "180-365d": 0.42,
        "365-730d": 0.4,
        "730-1100d": 0.58
      },
      "byCategory": {
        "Basis Trading|365-730d": 0.53,
        "Bridge|1100d+": 0.83,
        "Bridge|365-730d": 0.38,
        "Bridge|730-1100d": 0.51,
        "CDP|1100d+": 0.83,
        "CDP|365-730d": 0.37,
        "Derivatives|0-180d": 0.3,
        "Derivatives|1100d+": 0.93,
        "Derivatives|180-365d": 0.21,
        "Dexs|0-180d": 0.32,
        "Dexs|1100d+": 0.82,
        "Dexs|180-365d": 0.53,
        "Dexs|365-730d": 0.59,
        "Dexs|730-1100d": 0.67,
        "Lending|0-180d": 0.54,
        "Lending|1100d+": 0.88,
        "Lending|180-365d": 0.49,
        "Lending|365-730d": 0.49,
        "Lending|730-1100d": 0.7,
        "Liquid Restaking|730-1100d": 0.6,
        "Liquid Staking|0-180d": 0.22,
        "Liquid Staking|1100d+": 0.79,
        "Liquid Staking|365-730d": 0.31,
        "Liquid Staking|730-1100d": 0.51,
        "Onchain Capital Allocator|365-730d": 0.3,
        "Onchain Capital Allocator|730-1100d": 0.58,
        "RWA|1100d+": 0.84,
        "RWA|180-365d": 0.41,
        "RWA|365-730d": 0.47,
        "RWA|730-1100d": 0.5,
        "Risk Curators|0-180d": 0.19,
        "Risk Curators|365-730d": 0.26,
        "Staking Pool|365-730d": 0.37,
        "Yield Aggregator|365-730d": 0.34,
        "Yield|0-180d": 0.3,
        "Yield|1100d+": 0.93,
        "Yield|180-365d": 0.41,
        "Yield|365-730d": 0.35
      }
    },
    "oddsMethod": "Empirical cohort rates: share of dated, non-exchange, non-versioned protocols that already have a token, by age bucket, shrunk halfway toward the bucket rate by category when the category has >= 5 dated protocols in the bucket."
  },
  "rows": [
    {
      "ageDays": 634,
      "breadth": 1.08,
      "category": "Bridge",
      "chains": [
        "Bitcoin",
        "Ripple",
        "Cardano",
        "Doge",
        "Litecoin"
      ],
      "expectedValue": 34684366,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 103982717,
      "growth": 0.97735,
      "impliedValue": 91274647,
      "implied_value_usd": 91274647,
      "launchOdds": 0.38,
      "listedAt": 1739836800,
      "mainChain": "Bitcoin",
      "maturity": 0.8316,
      "name": "Coinbase Bridge",
      "rank": 1,
      "slug": "coinbase-bridge",
      "tvl": 7230430318,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Arbitrum",
        "Solana",
        "Monad",
        "Arc",
        "Katana",
        "Polygon",
        "Unichain",
        "Corn"
      ],
      "expectedValue": 16310214,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 66059562,
      "growth": 0.99123,
      "impliedValue": 62731592,
      "implied_value_usd": 62731592,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Base",
      "maturity": 0.79836,
      "name": "Steakhouse Financial",
      "rank": 2,
      "slug": "steakhouse-financial",
      "tvl": 2753981495,
      "watchlist": true
    },
    {
      "ageDays": 407,
      "breadth": 1.06,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Ink",
        "Solana",
        "Tempo"
      ],
      "expectedValue": 13767927,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 66100180,
      "growth": 1.00947,
      "impliedValue": 52953565,
      "implied_value_usd": 52953565,
      "launchOdds": 0.26,
      "listedAt": 1759449600,
      "mainChain": "Ethereum",
      "maturity": 0.7486799999999999,
      "name": "Sentora Curator",
      "rank": 3,
      "slug": "sentora-curator",
      "tvl": 2757585593,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance",
        "Ethereum",
        "Arbitrum",
        "Stable",
        "Morph",
        "Solana",
        "Hyperliquid L1",
        "Polygon",
        "Optimism",
        "Unichain",
        "Katana",
        "Arc",
        "Tempo"
      ],
      "expectedValue": 12950072,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 50842116,
      "growth": 1.02258,
      "impliedValue": 49807969,
      "implied_value_usd": 49807969,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Base",
      "maturity": 0.79836,
      "name": "Gauntlet",
      "rank": 4,
      "slug": "gauntlet",
      "tvl": 1577685462,
      "watchlist": true
    },
    {
      "ageDays": 632,
      "breadth": 1.2,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ink",
        "Ethereum",
        "Optimism",
        "Monad",
        "Plasma",
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Berachain",
        "Sonic",
        "Binance",
        "BOB",
        "Scroll"
      ],
      "expectedValue": 14640580,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 3.5,
        "mainChain": "Ink",
        "steps": [
          "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 50625460,
      "growth": 0.96684,
      "impliedValue": 48801932,
      "implied_value_usd": 48801932,
      "launchOdds": 0.3,
      "listedAt": 1740009600,
      "mainChain": "Ink",
      "maturity": 0.83087,
      "name": "Veda",
      "rank": 5,
      "slug": "veda",
      "tvl": 1563415482,
      "watchlist": true
    },
    {
      "ageDays": 165,
      "breadth": 1.2,
      "category": "Bridge",
      "chains": [
        "Ethereum",
        "Solana",
        "Avalanche",
        "Base",
        "Hyperliquid L1",
        "Arbitrum",
        "Ronin",
        "Bittensor EVM",
        "Optimism",
        "Pharos",
        "BOB",
        "Binance",
        "0G",
        "Astar",
        "World Chain",
        "zkSync Era",
        "Polygon",
        "Linea",
        "HashKey Chain",
        "Sonic",
        "Shibarium"
      ],
      "expectedValue": 11449759,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 54144542,
      "growth": 0.98849,
      "impliedValue": 42406513,
      "implied_value_usd": 42406513,
      "launchOdds": 0.27,
      "listedAt": 1780358400,
      "mainChain": "Ethereum",
      "maturity": 0.66027,
      "name": "CCIP",
      "rank": 6,
      "slug": "ccip",
      "tvl": 1803730474,
      "watchlist": false
    },
    {
      "ageDays": 611,
      "breadth": 1.04,
      "category": "CDP",
      "chains": [
        "Tron",
        "Ethereum",
        "Binance"
      ],
      "expectedValue": 13184760,
      "farmPlan": {
        "capitalUsd": 500,
        "estCostUsd": 3.5,
        "mainChain": "Tron",
        "steps": [
          "Get Tron gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Tron gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 42095547,
      "growth": 0.98878,
      "impliedValue": 35634486,
      "implied_value_usd": 35634486,
      "launchOdds": 0.37,
      "listedAt": 1741824000,
      "mainChain": "Tron",
      "maturity": 0.8232,
      "name": "USDD",
      "rank": 7,
      "slug": "usdd",
      "tvl": 1055793606,
      "watchlist": true
    },
    {
      "ageDays": 638,
      "breadth": 1.14,
      "category": "Bridge",
      "chains": [
        "Bitcoin",
        "Zcash",
        "Ethereum",
        "Solana",
        "Plasma",
        "Monad",
        "Base",
        "Avalanche"
      ],
      "expectedValue": 13130759,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 38055528,
      "growth": 0.95611,
      "impliedValue": 34554629,
      "implied_value_usd": 34554629,
      "launchOdds": 0.38,
      "listedAt": 1739491200,
      "mainChain": "Bitcoin",
      "maturity": 0.8330599999999999,
      "name": "Unit",
      "rank": 8,
      "slug": "unit",
      "tvl": 851821074,
      "watchlist": false
    },
    {
      "ageDays": 862,
      "breadth": 1.08,
      "category": "Bridge",
      "chains": [
        "Binance",
        "Ethereum",
        "Arbitrum",
        "Solana",
        "Scroll"
      ],
      "expectedValue": 16615117,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 32393670,
      "growth": 1.01785,
      "impliedValue": 32578662,
      "implied_value_usd": 32578662,
      "launchOdds": 0.51,
      "listedAt": 1720137600,
      "mainChain": "Binance",
      "maturity": 0.91489,
      "name": "Aster Bridge",
      "rank": 9,
      "slug": "aster-bridge",
      "tvl": 604647744,
      "watchlist": false
    },
    {
      "ageDays": 710,
      "breadth": 1.2,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Stellar",
        "Flare",
        "Monad",
        "Hyperliquid L1",
        "Avalanche",
        "Solana",
        "Fluent",
        "Base",
        "Citrea",
        "Sui",
        "Plasma",
        "Binance",
        "Mezo",
        "Ink"
      ],
      "expectedValue": 9461883,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 29600260,
      "growth": 1.03325,
      "impliedValue": 31539611,
      "implied_value_usd": 31539611,
      "launchOdds": 0.3,
      "listedAt": 1733270400,
      "mainChain": "Ethereum",
      "maturity": 0.85936,
      "name": "Upshift",
      "rank": 10,
      "slug": "upshift",
      "tvl": 499083733,
      "watchlist": true
    },
    {
      "ageDays": 1186,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 23331132,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 30866666,
      "growth": 0.9568,
      "impliedValue": 29533078,
      "implied_value_usd": 29533078,
      "launchOdds": 0.79,
      "listedAt": 1692144000,
      "mainChain": "Ethereum",
      "maturity": 1,
      "name": "Liquid Collective",
      "rank": 11,
      "slug": "liquid-collective",
      "tvl": 545612724,
      "watchlist": false
    },
    {
      "ageDays": 831,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 13906568,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 31441554,
      "growth": 0.95982,
      "impliedValue": 27267780,
      "implied_value_usd": 27267780,
      "launchOdds": 0.51,
      "listedAt": 1722816000,
      "mainChain": "Bitcoin",
      "maturity": 0.9035599999999999,
      "name": "Function FBTC",
      "rank": 12,
      "slug": "function-fbtc",
      "tvl": 567461183,
      "watchlist": false
    },
    {
      "ageDays": 1845,
      "breadth": 1,
      "category": "Prediction Market",
      "chains": [
        "Polygon"
      ],
      "expectedValue": 20334505,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.14,
        "mainChain": "Polygon",
        "steps": [
          "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Take a small position in a live market and hold it to resolution",
          "Trade a second market in a different category so the activity is not one bet",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Take a small position in a live market and hold it to resolution",
        "Trade a second market in a different category so the activity is not one bet",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 24026906,
      "growth": 0.9956699999999999,
      "impliedValue": 23922947,
      "implied_value_usd": 23922947,
      "launchOdds": 0.85,
      "listedAt": 1635206400,
      "mainChain": "Polygon",
      "maturity": 1,
      "name": "Polymarket International",
      "rank": 13,
      "slug": "polymarket-international",
      "tvl": 320193439,
      "watchlist": false
    },
    {
      "ageDays": 726,
      "breadth": 1.12,
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Mantle",
        "Arbitrum",
        "Optimism",
        "Base",
        "Binance",
        "Scroll"
      ],
      "expectedValue": 7574957,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 22569571,
      "growth": 1.01869,
      "impliedValue": 22279286,
      "implied_value_usd": 22279286,
      "launchOdds": 0.34,
      "listedAt": 1731888000,
      "mainChain": "Ethereum",
      "maturity": 0.86521,
      "name": "CIAN Yield Layer",
      "rank": 14,
      "slug": "cian-yield-layer",
      "tvl": 280281384,
      "watchlist": false
    },
    {
      "ageDays": 886,
      "breadth": 1,
      "category": "Collateral Markets",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 10987021,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 21545879,
      "growth": 0.95187,
      "impliedValue": 18943140,
      "implied_value_usd": 18943140,
      "launchOdds": 0.58,
      "listedAt": 1718064000,
      "mainChain": "Ethereum",
      "maturity": 0.92365,
      "name": "Symbiotic",
      "rank": 15,
      "slug": "symbiotic",
      "tvl": 253923299,
      "watchlist": true
    },
    {
      "ageDays": 543,
      "breadth": 1.18,
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Arbitrum",
        "Plasma",
        "Solana",
        "Hyperliquid L1",
        "Katana",
        "Stable",
        "XRPL EVM",
        "Binance"
      ],
      "expectedValue": 4863981,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 20211907,
      "growth": 0.9825,
      "impliedValue": 18707620,
      "implied_value_usd": 18707620,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Monad",
      "maturity": 0.79836,
      "name": "Hyperithm",
      "rank": 16,
      "slug": "hyperithm",
      "tvl": 221638535,
      "watchlist": true
    },
    {
      "ageDays": 708,
      "breadth": 1.04,
      "category": "RWA",
      "chains": [
        "Avalanche",
        "Ethereum",
        "Plume Mainnet"
      ],
      "expectedValue": 8774085,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 1.05,
        "mainChain": "Avalanche",
        "steps": [
          "Get Avalanche gas (1.05 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Avalanche gas (1.05 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 21043906,
      "growth": 0.9934299999999999,
      "impliedValue": 18668266,
      "implied_value_usd": 18668266,
      "launchOdds": 0.47,
      "listedAt": 1733443200,
      "mainChain": "Avalanche",
      "maturity": 0.85863,
      "name": "OpenTrade",
      "rank": 17,
      "slug": "opentrade",
      "tvl": 241501527,
      "watchlist": true
    },
    {
      "ageDays": 749,
      "breadth": 1.08,
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Plume Mainnet",
        "Solana",
        "Binance",
        "Avalanche"
      ],
      "expectedValue": 9213212,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 19773636,
      "growth": 0.98768,
      "impliedValue": 18426424,
      "implied_value_usd": 18426424,
      "launchOdds": 0.5,
      "listedAt": 1729900800,
      "mainChain": "Ethereum",
      "maturity": 0.87361,
      "name": "Plume Vaults",
      "rank": 18,
      "slug": "plume-vaults",
      "tvl": 211537977,
      "watchlist": true
    },
    {
      "ageDays": 233,
      "breadth": 1.18,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Solana",
        "Pharos",
        "Monad",
        "Sei",
        "Base",
        "Binance",
        "Citrea",
        "Etherlink",
        "Plume Mainnet"
      ],
      "expectedValue": 7739033,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 23027023,
      "growth": 0.98982,
      "impliedValue": 18426268,
      "implied_value_usd": 18426268,
      "launchOdds": 0.42,
      "listedAt": 1774483200,
      "mainChain": "Ethereum",
      "maturity": 0.68511,
      "name": "RockawayX",
      "rank": 19,
      "slug": "rockawayx",
      "tvl": 292506628,
      "watchlist": true
    },
    {
      "ageDays": 488,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Solana"
      ],
      "expectedValue": 8645099,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 23624182,
      "growth": 1.00043,
      "impliedValue": 18393827,
      "implied_value_usd": 18393827,
      "launchOdds": 0.47,
      "listedAt": 1752451200,
      "mainChain": "Solana",
      "maturity": 0.77826,
      "name": "OnRe",
      "rank": 20,
      "slug": "onre",
      "tvl": 308882355,
      "watchlist": true
    },
    {
      "ageDays": 45,
      "breadth": 1.02,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Optimism"
      ],
      "expectedValue": 3445163,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 30006874,
      "growth": 0.96105,
      "impliedValue": 18132438,
      "implied_value_usd": 18132438,
      "launchOdds": 0.19,
      "listedAt": 1790726400,
      "mainChain": "Ethereum",
      "maturity": 0.6164400000000001,
      "name": "Nonce Capital",
      "rank": 21,
      "slug": "nonce-capital",
      "tvl": 513783671,
      "watchlist": true
    },
    {
      "ageDays": 638,
      "breadth": 1.12,
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum",
        "Base",
        "Pharos",
        "Hemi",
        "Bitlayer",
        "CORE"
      ],
      "expectedValue": 9447293,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 19922222,
      "growth": 0.95896,
      "impliedValue": 17825081,
      "implied_value_usd": 17825081,
      "launchOdds": 0.53,
      "listedAt": 1739491200,
      "mainChain": "Binance",
      "maturity": 0.8330599999999999,
      "name": "BitFi Basis",
      "rank": 22,
      "slug": "bitfi-basis",
      "tvl": 214934379,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.16,
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Optimism",
        "Hyperliquid L1",
        "Plasma",
        "Arbitrum",
        "Binance",
        "Unichain",
        "Avalanche"
      ],
      "expectedValue": 4552407,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 19604697,
      "growth": 0.96439,
      "impliedValue": 17509256,
      "implied_value_usd": 17509256,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Monad",
      "maturity": 0.79836,
      "name": "K3 Capital",
      "rank": 23,
      "slug": "k3-capital",
      "tvl": 207711162,
      "watchlist": true
    },
    {
      "ageDays": 925,
      "breadth": 1,
      "category": "Chain",
      "chains": [
        "BSquared"
      ],
      "expectedValue": 10021062,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "BSquared",
        "steps": [
          "Get BSquared gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get BSquared gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 19203742,
      "growth": 0.95928,
      "impliedValue": 17277693,
      "implied_value_usd": 17277693,
      "launchOdds": 0.58,
      "listedAt": 1714694400,
      "mainChain": "BSquared",
      "maturity": 0.9379,
      "name": "Hive Protocol",
      "rank": 24,
      "slug": "hive-protocol",
      "tvl": 198776765,
      "watchlist": true
    },
    {
      "ageDays": 691,
      "breadth": 1.2,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Base",
        "Binance",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "TAC",
        "Hemi",
        "Linea",
        "Rayls",
        "Monad",
        "Robinhood Chain",
        "Optimism",
        "Katana",
        "Sonic",
        "Mantle",
        "Arc",
        "Berachain",
        "Flare",
        "Polygon",
        "Unichain",
        "World Chain"
      ],
      "expectedValue": 5114726,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 16889978,
      "growth": 0.98682,
      "impliedValue": 17049085,
      "implied_value_usd": 17049085,
      "launchOdds": 0.3,
      "listedAt": 1734912000,
      "mainChain": "Ethereum",
      "maturity": 0.85242,
      "name": "Lagoon",
      "rank": 25,
      "slug": "lagoon",
      "tvl": 151263522,
      "watchlist": true
    },
    {
      "ageDays": 137,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Anubis"
      ],
      "expectedValue": 5291953,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Anubis",
        "steps": [
          "Get Anubis gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Anubis gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 25061879,
      "growth": 1.0151000000000001,
      "impliedValue": 16537352,
      "implied_value_usd": 16537352,
      "launchOdds": 0.32,
      "listedAt": 1782777600,
      "mainChain": "Anubis",
      "maturity": 0.6500499999999999,
      "name": "RocketSwap Anubis V2",
      "rank": 26,
      "slug": "rocketswap-anubis-v2",
      "tvl": 350253227,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1.06,
      "category": "CDP Manager",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Optimism",
        "Base"
      ],
      "expectedValue": 6425398,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 22420846,
      "growth": 0.9216799999999999,
      "impliedValue": 16063494,
      "implied_value_usd": 16063494,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Ethereum",
      "maturity": 0.73333,
      "name": "Defi Saver Asset Management",
      "rank": 27,
      "slug": "defi-saver-asset-management",
      "tvl": 276366296,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "Flare",
        "Base",
        "Ethereum",
        "Monad",
        "Hyperliquid L1",
        "Starknet",
        "Katana",
        "Arbitrum",
        "Hemi",
        "Unichain",
        "Polygon"
      ],
      "expectedValue": 4166713,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Flare",
        "steps": [
          "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 17431729,
      "growth": 0.95963,
      "impliedValue": 16025819,
      "implied_value_usd": 16025819,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Flare",
      "maturity": 0.79836,
      "name": "Clearstar",
      "rank": 28,
      "slug": "clearstar",
      "tvl": 161773491,
      "watchlist": true
    },
    {
      "ageDays": 56,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Bittensor"
      ],
      "expectedValue": 5009811,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bittensor",
        "steps": [
          "Get Bittensor gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bittensor gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 25912335,
      "growth": 0.97376,
      "impliedValue": 15655658,
      "implied_value_usd": 15655658,
      "launchOdds": 0.32,
      "listedAt": 1789776000,
      "mainChain": "Bittensor",
      "maturity": 0.62046,
      "name": "Bittensor dTAO",
      "rank": 29,
      "slug": "bittensor-dtao",
      "tvl": 376026255,
      "watchlist": true
    },
    {
      "ageDays": 474,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Provenance"
      ],
      "expectedValue": 7645782,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Provenance",
        "steps": [
          "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 18824010,
      "growth": 1.07214,
      "impliedValue": 15603637,
      "implied_value_usd": 15603637,
      "launchOdds": 0.49,
      "listedAt": 1753660800,
      "mainChain": "Provenance",
      "maturity": 0.77315,
      "name": "Figure Markets Prime",
      "rank": 30,
      "slug": "figure-markets-prime",
      "tvl": 190506995,
      "watchlist": false
    },
    {
      "ageDays": 45,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3355471,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 23768308,
      "growth": 1.04098,
      "impliedValue": 15252141,
      "implied_value_usd": 15252141,
      "launchOdds": 0.22,
      "listedAt": 1790726400,
      "mainChain": "Solana",
      "maturity": 0.6164400000000001,
      "name": "Forward Industries SOL",
      "rank": 31,
      "slug": "forward-industries-sol",
      "tvl": 312905588,
      "watchlist": false
    },
    {
      "ageDays": 290,
      "breadth": 1.08,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Robinhood Chain",
        "RSK",
        "Mezo",
        "Monad"
      ],
      "expectedValue": 6394285,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 20674579,
      "growth": 0.96587,
      "impliedValue": 15224488,
      "implied_value_usd": 15224488,
      "launchOdds": 0.42,
      "listedAt": 1769558400,
      "mainChain": "Ethereum",
      "maturity": 0.70594,
      "name": "Mellow Core",
      "rank": 32,
      "slug": "mellow-core",
      "tvl": 232572763,
      "watchlist": false
    },
    {
      "ageDays": 499,
      "breadth": 1.08,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Base",
        "Morph",
        "Ethereum",
        "Arbitrum",
        "Optimism"
      ],
      "expectedValue": 4378378,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 17581811,
      "growth": 0.98252,
      "impliedValue": 14594594,
      "implied_value_usd": 14594594,
      "launchOdds": 0.3,
      "listedAt": 1751500800,
      "mainChain": "Base",
      "maturity": 0.78228,
      "name": "Aera V3",
      "rank": 33,
      "slug": "aera-v3",
      "tvl": 164751329,
      "watchlist": false
    },
    {
      "ageDays": 694,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 5519166,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 17773287,
      "growth": 0.9574400000000001,
      "impliedValue": 14524122,
      "implied_value_usd": 14524122,
      "launchOdds": 0.38,
      "listedAt": 1734652800,
      "mainChain": "Bitcoin",
      "maturity": 0.85352,
      "name": "Stacks sBTC",
      "rank": 34,
      "slug": "stacks-sbtc",
      "tvl": 168592297,
      "watchlist": false
    },
    {
      "ageDays": 694,
      "breadth": 1.04,
      "category": "Restaking",
      "chains": [
        "Bitcoin",
        "CORE",
        "Babylon Genesis"
      ],
      "expectedValue": 5673068,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Restake through the protocol and hold the receipt for the season",
          "Delegate or allocate the receipt once so the position is used, not parked",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Restake through the protocol and hold the receipt for the season",
        "Delegate or allocate the receipt once so the position is used, not parked",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 18036132,
      "growth": 0.88587,
      "impliedValue": 14182670,
      "implied_value_usd": 14182670,
      "launchOdds": 0.4,
      "listedAt": 1734652800,
      "mainChain": "Bitcoin",
      "maturity": 0.85352,
      "name": "b14g",
      "rank": 35,
      "slug": "b14g",
      "tvl": 173941404,
      "watchlist": true
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Payments",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 5642489,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 20049320,
      "growth": 0.9594199999999999,
      "impliedValue": 14106223,
      "implied_value_usd": 14106223,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Bitcoin",
      "maturity": 0.73333,
      "name": "Lightning Network",
      "rank": 36,
      "slug": "lightning-network",
      "tvl": 217862346,
      "watchlist": true
    },
    {
      "ageDays": 1563,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Algorand"
      ],
      "expectedValue": 11743086,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Algorand",
        "steps": [
          "Get Algorand gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Algorand gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13978466,
      "growth": 1.0001,
      "impliedValue": 13979864,
      "implied_value_usd": 13979864,
      "launchOdds": 0.84,
      "listedAt": 1659571200,
      "mainChain": "Algorand",
      "maturity": 1,
      "name": "Lofty",
      "rank": 37,
      "slug": "lofty",
      "tvl": 101135900,
      "watchlist": true
    },
    {
      "ageDays": 1778,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 10436362,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13847782,
      "growth": 0.95399,
      "impliedValue": 13210585,
      "implied_value_usd": 13210585,
      "launchOdds": 0.79,
      "listedAt": 1640995200,
      "mainChain": "Solana",
      "maturity": 1,
      "name": "JPool",
      "rank": 38,
      "slug": "jpool",
      "tvl": 99134763,
      "watchlist": false
    },
    {
      "ageDays": 199,
      "breadth": 1.02,
      "category": "RWA",
      "chains": [
        "Pharos",
        "Sui"
      ],
      "expectedValue": 5401567,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Pharos",
        "steps": [
          "Get Pharos gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Pharos gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 19177833,
      "growth": 1.00119,
      "impliedValue": 13174553,
      "implied_value_usd": 13174553,
      "launchOdds": 0.41,
      "listedAt": 1777420800,
      "mainChain": "Pharos",
      "maturity": 0.67269,
      "name": "R25",
      "rank": 39,
      "slug": "r25",
      "tvl": 198206607,
      "watchlist": true
    },
    {
      "ageDays": 415,
      "breadth": 1.02,
      "category": "Bridge",
      "chains": [
        "Ripple",
        "Flare"
      ],
      "expectedValue": 4750032,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Ripple",
        "steps": [
          "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 17167495,
      "growth": 0.94977,
      "impliedValue": 12500083,
      "implied_value_usd": 12500083,
      "launchOdds": 0.38,
      "listedAt": 1758758400,
      "mainChain": "Ripple",
      "maturity": 0.7516,
      "name": "FAssets",
      "rank": 40,
      "slug": "fassets",
      "tvl": 156600598,
      "watchlist": false
    },
    {
      "ageDays": 474,
      "breadth": 1,
      "category": "OTC Marketplace",
      "chains": [
        "Provenance"
      ],
      "expectedValue": 4931273,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Provenance",
        "steps": [
          "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 15801025,
      "growth": 1.00914,
      "impliedValue": 12328184,
      "implied_value_usd": 12328184,
      "launchOdds": 0.4,
      "listedAt": 1753660800,
      "mainChain": "Provenance",
      "maturity": 0.77315,
      "name": "Figure Markets Exchange",
      "rank": 41,
      "slug": "figure-markets-exchange",
      "tvl": 131265792,
      "watchlist": false
    },
    {
      "ageDays": 219,
      "breadth": 1.04,
      "category": "Stablecoin Wrapper",
      "chains": [
        "Ethereum",
        "Monad",
        "Binance"
      ],
      "expectedValue": 5048859,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 17049204,
      "growth": 0.99701,
      "impliedValue": 12021093,
      "implied_value_usd": 12021093,
      "launchOdds": 0.42,
      "listedAt": 1775692800,
      "mainChain": "Ethereum",
      "maturity": 0.68,
      "name": "Saturn",
      "rank": 42,
      "slug": "saturn",
      "tvl": 154313682,
      "watchlist": true
    },
    {
      "ageDays": 544,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3656083,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 15587526,
      "growth": 0.94729,
      "impliedValue": 11793817,
      "implied_value_usd": 11793817,
      "launchOdds": 0.31,
      "listedAt": 1747612800,
      "mainChain": "Solana",
      "maturity": 0.79872,
      "name": "Phantom SOL",
      "rank": 43,
      "slug": "phantom-sol",
      "tvl": 127520855,
      "watchlist": false
    },
    {
      "ageDays": 352,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Monad"
      ],
      "expectedValue": 5758188,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 16085499,
      "growth": 1.00271,
      "impliedValue": 11751405,
      "implied_value_usd": 11751405,
      "launchOdds": 0.49,
      "listedAt": 1764201600,
      "mainChain": "Monad",
      "maturity": 0.72858,
      "name": "Curvance",
      "rank": 44,
      "slug": "curvance",
      "tvl": 136345059,
      "watchlist": true
    },
    {
      "ageDays": 792,
      "breadth": 1.2,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Katana",
        "Unichain",
        "Avalanche",
        "Plasma",
        "Hyperliquid L1",
        "Monad",
        "Ink",
        "Robinhood Chain",
        "Flare"
      ],
      "expectedValue": 6801578,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11619371,
      "growth": 0.94572,
      "impliedValue": 11726859,
      "implied_value_usd": 11726859,
      "launchOdds": 0.58,
      "listedAt": 1726185600,
      "mainChain": "Base",
      "maturity": 0.88932,
      "name": "IPOR Fusion",
      "rank": 45,
      "slug": "ipor-fusion",
      "tvl": 68250116,
      "watchlist": false
    },
    {
      "ageDays": 613,
      "breadth": 1.04,
      "category": "Derivatives",
      "chains": [
        "Arc",
        "Ethereum",
        "Starknet"
      ],
      "expectedValue": 4593467,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Arc",
        "steps": [
          "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13667764,
      "growth": 0.98053,
      "impliedValue": 11483667,
      "implied_value_usd": 11483667,
      "launchOdds": 0.4,
      "listedAt": 1741651200,
      "mainChain": "Arc",
      "maturity": 0.8239299999999999,
      "name": "Extended Perps",
      "rank": 46,
      "slug": "extended-perps",
      "tvl": 96412875,
      "watchlist": false
    },
    {
      "ageDays": 177,
      "breadth": 1.04,
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum",
        "Base"
      ],
      "expectedValue": 2158599,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Arc",
        "steps": [
          "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 15728902,
      "growth": 1.0449300000000001,
      "impliedValue": 11361047,
      "implied_value_usd": 11361047,
      "launchOdds": 0.19,
      "listedAt": 1779321600,
      "mainChain": "Arc",
      "maturity": 0.6646599999999999,
      "name": "Galaxy Curation",
      "rank": 47,
      "slug": "galaxy-curation",
      "tvl": 129994276,
      "watchlist": true
    },
    {
      "ageDays": 1061,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Stacks"
      ],
      "expectedValue": 5637518,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stacks",
        "steps": [
          "Get Stacks gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stacks gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11609602,
      "growth": 0.96411,
      "impliedValue": 11053958,
      "implied_value_usd": 11053958,
      "launchOdds": 0.51,
      "listedAt": 1702944000,
      "mainChain": "Stacks",
      "maturity": 0.98758,
      "name": "StackingDAO",
      "rank": 48,
      "slug": "stackingdao",
      "tvl": 68128093,
      "watchlist": false
    },
    {
      "ageDays": 638,
      "breadth": 1.02,
      "category": "CeDeFi",
      "chains": [
        "Ripple",
        "Ethereum"
      ],
      "expectedValue": 4309679,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Ripple",
        "steps": [
          "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13459671,
      "growth": 0.9420499999999999,
      "impliedValue": 10774197,
      "implied_value_usd": 10774197,
      "launchOdds": 0.4,
      "listedAt": 1739491200,
      "mainChain": "Ripple",
      "maturity": 0.8330599999999999,
      "name": "Doppler Finance",
      "rank": 49,
      "slug": "doppler-finance",
      "tvl": 93316487,
      "watchlist": true
    },
    {
      "ageDays": 423,
      "breadth": 1.1,
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Sui",
        "Base",
        "Pharos",
        "Monad",
        "Arbitrum"
      ],
      "expectedValue": 5039180,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13233539,
      "growth": 0.9761599999999999,
      "impliedValue": 10721660,
      "implied_value_usd": 10721660,
      "launchOdds": 0.47,
      "listedAt": 1758067200,
      "mainChain": "Ethereum",
      "maturity": 0.75452,
      "name": "Ember",
      "rank": 50,
      "slug": "ember",
      "tvl": 90012351,
      "watchlist": true
    },
    {
      "ageDays": 394,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Ink"
      ],
      "expectedValue": 5226161,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Ink",
        "steps": [
          "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 14622875,
      "growth": 0.98045,
      "impliedValue": 10665635,
      "implied_value_usd": 10665635,
      "launchOdds": 0.49,
      "listedAt": 1760572800,
      "mainChain": "Ink",
      "maturity": 0.74393,
      "name": "Tydro",
      "rank": 51,
      "slug": "tydro",
      "tvl": 111314194,
      "watchlist": true
    },
    {
      "ageDays": 541,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Avalanche"
      ],
      "expectedValue": 3061127,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 1.05,
        "mainChain": "Avalanche",
        "steps": [
          "Get Avalanche gas (1.05 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Avalanche gas (1.05 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13548802,
      "growth": 0.9441900000000001,
      "impliedValue": 10203757,
      "implied_value_usd": 10203757,
      "launchOdds": 0.3,
      "listedAt": 1747872000,
      "mainChain": "Avalanche",
      "maturity": 0.79763,
      "name": "Avant avUSD",
      "rank": 52,
      "slug": "avant-avusd",
      "tvl": 94636180,
      "watchlist": false
    },
    {
      "ageDays": 65,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2729897,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 16209354,
      "growth": 1.00002,
      "impliedValue": 10110731,
      "implied_value_usd": 10110731,
      "launchOdds": 0.27,
      "listedAt": 1788998400,
      "mainChain": "Ethereum",
      "maturity": 0.62374,
      "name": "Theo Network thUSD",
      "rank": 53,
      "slug": "theo-network-thusd",
      "tvl": 138588449,
      "watchlist": false
    },
    {
      "ageDays": 403,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 3719104,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 13670707,
      "growth": 0.95812,
      "impliedValue": 9787117,
      "implied_value_usd": 9787117,
      "launchOdds": 0.38,
      "listedAt": 1759795200,
      "mainChain": "Bitcoin",
      "maturity": 0.74721,
      "name": "Bitget bgBTC",
      "rank": 54,
      "slug": "bitget-bgbtc",
      "tvl": 96457044,
      "watchlist": false
    },
    {
      "ageDays": 766,
      "breadth": 1.02,
      "category": "Restaked BTC",
      "chains": [
        "Ethereum",
        "Bitcoin"
      ],
      "expectedValue": 5630869,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11287921,
      "growth": 0.95839,
      "impliedValue": 9708396,
      "implied_value_usd": 9708396,
      "launchOdds": 0.58,
      "listedAt": 1728432000,
      "mainChain": "Ethereum",
      "maturity": 0.87982,
      "name": "SolvBTC LSTs",
      "rank": 55,
      "slug": "solvbtc-lsts",
      "tvl": 64174362,
      "watchlist": false
    },
    {
      "ageDays": 535,
      "breadth": 1.04,
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Monad",
        "Base"
      ],
      "expectedValue": 3376010,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11814867,
      "growth": 0.9868899999999999,
      "impliedValue": 9645743,
      "implied_value_usd": 9645743,
      "launchOdds": 0.35,
      "listedAt": 1748390400,
      "mainChain": "Ethereum",
      "maturity": 0.79543,
      "name": "infiniFi",
      "rank": 56,
      "slug": "infinifi",
      "tvl": 70716524,
      "watchlist": true
    },
    {
      "ageDays": 178,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1826579,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 14129830,
      "growth": 1.02308,
      "impliedValue": 9613576,
      "implied_value_usd": 9613576,
      "launchOdds": 0.19,
      "listedAt": 1779235200,
      "mainChain": "Ethereum",
      "maturity": 0.66502,
      "name": "Armitage by Wintermute",
      "rank": 57,
      "slug": "armitage-by-wintermute",
      "tvl": 103480212,
      "watchlist": true
    },
    {
      "ageDays": 1368,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 8282559,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9414138,
      "growth": 0.9997699999999999,
      "impliedValue": 9411999,
      "implied_value_usd": 9411999,
      "launchOdds": 0.88,
      "listedAt": 1676419200,
      "mainChain": "Ethereum",
      "maturity": 1,
      "name": "Flux Finance",
      "rank": 58,
      "slug": "flux-finance",
      "tvl": 43614505,
      "watchlist": false
    },
    {
      "ageDays": 113,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Monad"
      ],
      "expectedValue": 2479371,
      "farmPlan": {
        "capitalUsd": 200,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 14311286,
      "growth": 1.00058,
      "impliedValue": 9182855,
      "implied_value_usd": 9182855,
      "launchOdds": 0.27,
      "listedAt": 1784851200,
      "mainChain": "Monad",
      "maturity": 0.64128,
      "name": "Valos",
      "rank": 59,
      "slug": "valos",
      "tvl": 106328133,
      "watchlist": true
    },
    {
      "ageDays": 659,
      "breadth": 1,
      "category": "Staking Pool",
      "chains": [
        "Algorand"
      ],
      "expectedValue": 3387711,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Algorand",
        "steps": [
          "Get Algorand gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol and hold the position for the season",
          "Claim or restake the rewards once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Algorand gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol and hold the position for the season",
        "Claim or restake the rewards once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11376812,
      "growth": 0.95725,
      "impliedValue": 9155976,
      "implied_value_usd": 9155976,
      "launchOdds": 0.37,
      "listedAt": 1737676800,
      "mainChain": "Algorand",
      "maturity": 0.84073,
      "name": "Reti Pooling",
      "rank": 60,
      "slug": "reti-pooling",
      "tvl": 65254391,
      "watchlist": true
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Chain",
      "chains": [
        "Noble"
      ],
      "expectedValue": 3659286,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Noble",
        "steps": [
          "Get Noble gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Noble gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 12741461,
      "growth": 0.97907,
      "impliedValue": 9148215,
      "implied_value_usd": 9148215,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Noble",
      "maturity": 0.73333,
      "name": "Noble",
      "rank": 61,
      "slug": "noble",
      "tvl": 83040073,
      "watchlist": true
    },
    {
      "ageDays": 752,
      "breadth": 1.1,
      "category": "Liquidity Manager",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plasma",
        "Robinhood Chain",
        "Binance"
      ],
      "expectedValue": 5302954,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9894695,
      "growth": 0.96036,
      "impliedValue": 9143025,
      "implied_value_usd": 9143025,
      "launchOdds": 0.58,
      "listedAt": 1729641600,
      "mainChain": "Ethereum",
      "maturity": 0.8747,
      "name": "Arrakis Modular",
      "rank": 62,
      "slug": "arrakis-modular",
      "tvl": 48488073,
      "watchlist": false
    },
    {
      "ageDays": 557,
      "breadth": 1.08,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Binance",
        "Avalanche",
        "Ethereum",
        "Berachain",
        "BOB"
      ],
      "expectedValue": 2714269,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10641218,
      "growth": 0.97982,
      "impliedValue": 9047562,
      "implied_value_usd": 9047562,
      "launchOdds": 0.3,
      "listedAt": 1746489600,
      "mainChain": "Binance",
      "maturity": 0.80347,
      "name": "Solv Strategies",
      "rank": 63,
      "slug": "solv-strategies",
      "tvl": 56603770,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.14,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Berachain",
        "Avalanche",
        "BOB",
        "Binance",
        "Monad",
        "TAC"
      ],
      "expectedValue": 2337631,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10262594,
      "growth": 0.9626,
      "impliedValue": 8990887,
      "implied_value_usd": 8990887,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Ethereum",
      "maturity": 0.79836,
      "name": "Tulipa Capital",
      "rank": 64,
      "slug": "tulipa-capital",
      "tvl": 52404471,
      "watchlist": true
    },
    {
      "ageDays": 970,
      "breadth": 1.06,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Base",
        "Polygon",
        "Arbitrum"
      ],
      "expectedValue": 5147341,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9089667,
      "growth": 0.96516,
      "impliedValue": 8874727,
      "implied_value_usd": 8874727,
      "launchOdds": 0.58,
      "listedAt": 1710806400,
      "mainChain": "Ethereum",
      "maturity": 0.9543400000000001,
      "name": "Aera V2",
      "rank": 65,
      "slug": "aera-v2",
      "tvl": 40478203,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "World Chain",
        "Ethereum",
        "Starknet",
        "Avalanche",
        "Optimism",
        "Base",
        "Plume Mainnet",
        "Linea",
        "Binance",
        "Sonic",
        "Unichain",
        "TAC",
        "BOB",
        "Berachain",
        "Arc",
        "Polygon",
        "Plasma"
      ],
      "expectedValue": 2291123,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "World Chain",
        "steps": [
          "Get World Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get World Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9740028,
      "growth": 0.94436,
      "impliedValue": 8812010,
      "implied_value_usd": 8812010,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "World Chain",
      "maturity": 0.79836,
      "name": "Re7 Labs",
      "rank": 66,
      "slug": "re7-labs",
      "tvl": 46889655,
      "watchlist": false
    },
    {
      "ageDays": 743,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Sui"
      ],
      "expectedValue": 4425015,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.14,
        "mainChain": "Sui",
        "steps": [
          "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10305403,
      "growth": 0.96617,
      "impliedValue": 8676499,
      "implied_value_usd": 8676499,
      "launchOdds": 0.51,
      "listedAt": 1730419200,
      "mainChain": "Sui",
      "maturity": 0.87142,
      "name": "SpringSui",
      "rank": 67,
      "slug": "springsui",
      "tvl": 52870670,
      "watchlist": false
    },
    {
      "ageDays": 480,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "expectedValue": 4242266,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11833985,
      "growth": 0.9435800000000001,
      "impliedValue": 8657686,
      "implied_value_usd": 8657686,
      "launchOdds": 0.49,
      "listedAt": 1753142400,
      "mainChain": "Solana",
      "maturity": 0.77534,
      "name": "Loopscale Lending",
      "rank": 68,
      "slug": "loopscale-lending",
      "tvl": 70960213,
      "watchlist": false
    },
    {
      "ageDays": 169,
      "breadth": 1.12,
      "category": "Risk Curators",
      "chains": [
        "Stellar",
        "Ethereum",
        "Base",
        "Flare",
        "Avalanche",
        "Robinhood Chain",
        "Hemi"
      ],
      "expectedValue": 1634028,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11199497,
      "growth": 1.0361099999999999,
      "impliedValue": 8600148,
      "implied_value_usd": 8600148,
      "launchOdds": 0.19,
      "listedAt": 1780012800,
      "mainChain": "Stellar",
      "maturity": 0.66174,
      "name": "Gami Labs",
      "rank": 69,
      "slug": "gami-labs",
      "tvl": 63109489,
      "watchlist": true
    },
    {
      "ageDays": 45,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2539596,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9809020,
      "growth": 1.4,
      "impliedValue": 8465319,
      "implied_value_usd": 8465319,
      "launchOdds": 0.3,
      "listedAt": 1790726400,
      "mainChain": "Ethereum",
      "maturity": 0.6164400000000001,
      "name": "Shift DeFi",
      "rank": 70,
      "slug": "shift-defi",
      "tvl": 47599147,
      "watchlist": false
    },
    {
      "ageDays": 914,
      "breadth": 1.2,
      "category": "Yield Aggregator",
      "chains": [
        "Base",
        "Ethereum",
        "Hyperliquid L1",
        "Robinhood Chain",
        "Arbitrum",
        "Monad",
        "Binance",
        "Optimism",
        "Avalanche",
        "Polygon",
        "Arc",
        "Unichain",
        "Ink",
        "Sonic",
        "Hemi",
        "Cronos",
        "Elysium Kinetiq",
        "Celo",
        "Linea",
        "Plasma",
        "Katana",
        "Berachain",
        "World Chain",
        "Mantle",
        "Peaq",
        "MegaETH",
        "Pulse",
        "Soneium",
        "Fraxtal",
        "Scroll",
        "Mode",
        "BOT Chain",
        "Tempo",
        "Telos",
        "Etherlink",
        "MetalL2",
        "ZetaChain",
        "Fantom",
        "Lisk"
      ],
      "expectedValue": 4753469,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7653142,
      "growth": 0.95559,
      "impliedValue": 8195636,
      "implied_value_usd": 8195636,
      "launchOdds": 0.58,
      "listedAt": 1715644800,
      "mainChain": "Base",
      "maturity": 0.93388,
      "name": "vfat.io",
      "rank": 71,
      "slug": "vfat.io",
      "tvl": 28071625,
      "watchlist": false
    },
    {
      "ageDays": 143,
      "breadth": 1,
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2211020,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 12326572,
      "growth": 1.0185499999999998,
      "impliedValue": 8188962,
      "implied_value_usd": 8188962,
      "launchOdds": 0.27,
      "listedAt": 1782259200,
      "mainChain": "Ethereum",
      "maturity": 0.65224,
      "name": "Tori Finance",
      "rank": 72,
      "slug": "tori-finance",
      "tvl": 77392441,
      "watchlist": true
    },
    {
      "ageDays": 73,
      "breadth": 1.02,
      "category": "Risk Curators",
      "chains": [
        "Arc",
        "Ethereum"
      ],
      "expectedValue": 1543996,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Arc",
        "steps": [
          "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arc gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 12743665,
      "growth": 0.99761,
      "impliedValue": 8126295,
      "implied_value_usd": 8126295,
      "launchOdds": 0.19,
      "listedAt": 1788307200,
      "mainChain": "Arc",
      "maturity": 0.62667,
      "name": "Keyrock",
      "rank": 73,
      "slug": "keyrock",
      "tvl": 83070632,
      "watchlist": true
    },
    {
      "ageDays": 92,
      "breadth": 1,
      "category": "Farm",
      "chains": [
        "Stellar"
      ],
      "expectedValue": 2186500,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 12750224,
      "growth": 1.0024199999999999,
      "impliedValue": 8098147,
      "implied_value_usd": 8098147,
      "launchOdds": 0.27,
      "listedAt": 1786665600,
      "mainChain": "Stellar",
      "maturity": 0.63361,
      "name": "Stellar DeFi Hub",
      "rank": 74,
      "slug": "stellar-defi-hub",
      "tvl": 83161634,
      "watchlist": false
    },
    {
      "ageDays": 649,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "expectedValue": 2789351,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9571190,
      "growth": 0.99473,
      "impliedValue": 7969574,
      "implied_value_usd": 7969574,
      "launchOdds": 0.35,
      "listedAt": 1738540800,
      "mainChain": "Solana",
      "maturity": 0.83708,
      "name": "Exponent Yield Exchange",
      "rank": 75,
      "slug": "exponent-yield-exchange",
      "tvl": 45177163,
      "watchlist": false
    },
    {
      "ageDays": 649,
      "breadth": 1.06,
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Sophon",
        "zkSync Era",
        "TAC"
      ],
      "expectedValue": 2763923,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8859579,
      "growth": 1.00455,
      "impliedValue": 7896921,
      "implied_value_usd": 7896921,
      "launchOdds": 0.35,
      "listedAt": 1738540800,
      "mainChain": "Ethereum",
      "maturity": 0.83708,
      "name": "Noon",
      "rank": 76,
      "slug": "noon",
      "tvl": 38329220,
      "watchlist": false
    },
    {
      "ageDays": 365,
      "breadth": 1.04,
      "category": "Yield",
      "chains": [
        "Plasma",
        "Monad",
        "Ethereum"
      ],
      "expectedValue": 2754537,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Plasma",
        "steps": [
          "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10706581,
      "growth": 0.96382,
      "impliedValue": 7870106,
      "implied_value_usd": 7870106,
      "launchOdds": 0.35,
      "listedAt": 1763078400,
      "mainChain": "Plasma",
      "maturity": 0.73333,
      "name": "Yuzu Money",
      "rank": 77,
      "slug": "yuzu-money",
      "tvl": 57346091,
      "watchlist": true
    },
    {
      "ageDays": 386,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Etherlink",
        "Base",
        "Monad",
        "Plasma",
        "Plume Mainnet",
        "TAC",
        "Linea",
        "Arbitrum",
        "Optimism"
      ],
      "expectedValue": 2011567,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9077080,
      "growth": 0.9585499999999999,
      "impliedValue": 7736795,
      "implied_value_usd": 7736795,
      "launchOdds": 0.26,
      "listedAt": 1761264000,
      "mainChain": "Ethereum",
      "maturity": 0.741,
      "name": "UltraYield Curator",
      "rank": 78,
      "slug": "ultrayield-curator",
      "tvl": 40359035,
      "watchlist": false
    },
    {
      "ageDays": 79,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1686763,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 12921924,
      "growth": 0.94352,
      "impliedValue": 7667104,
      "implied_value_usd": 7667104,
      "launchOdds": 0.22,
      "listedAt": 1787788800,
      "mainChain": "Solana",
      "maturity": 0.62886,
      "name": "Phase Delegation",
      "rank": 79,
      "slug": "phase-delegation",
      "tvl": 85562471,
      "watchlist": false
    },
    {
      "ageDays": 86,
      "breadth": 1,
      "category": "Basis Trading",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2025276,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11769920,
      "growth": 1.00933,
      "impliedValue": 7501021,
      "implied_value_usd": 7501021,
      "launchOdds": 0.27,
      "listedAt": 1787184000,
      "mainChain": "Ethereum",
      "maturity": 0.63142,
      "name": "Axis",
      "rank": 80,
      "slug": "axis",
      "tvl": 70145354,
      "watchlist": true
    },
    {
      "ageDays": 870,
      "breadth": 1.08,
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Base",
        "Binance",
        "Mantle"
      ],
      "expectedValue": 4285956,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7492762,
      "growth": 0.99495,
      "impliedValue": 7389580,
      "implied_value_usd": 7389580,
      "launchOdds": 0.58,
      "listedAt": 1719446400,
      "mainChain": "Arbitrum",
      "maturity": 0.9178099999999999,
      "name": "Apex Omni",
      "rank": 81,
      "slug": "apex-omni",
      "tvl": 26834758,
      "watchlist": false
    },
    {
      "ageDays": 137,
      "breadth": 1.02,
      "category": "Cross Chain Bridge",
      "chains": [
        "Ethereum",
        "Arc"
      ],
      "expectedValue": 1965913,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 11381411,
      "growth": 0.96485,
      "impliedValue": 7281159,
      "implied_value_usd": 7281159,
      "launchOdds": 0.27,
      "listedAt": 1782777600,
      "mainChain": "Ethereum",
      "maturity": 0.6500499999999999,
      "name": "Circle Gateway",
      "rank": 82,
      "slug": "circle-gateway",
      "tvl": 65310531,
      "watchlist": false
    },
    {
      "ageDays": 418,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 2753009,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10123212,
      "growth": 0.9508,
      "impliedValue": 7244760,
      "implied_value_usd": 7244760,
      "launchOdds": 0.38,
      "listedAt": 1758499200,
      "mainChain": "Bitcoin",
      "maturity": 0.7526900000000001,
      "name": "OKX xBTC",
      "rank": 83,
      "slug": "okx-xbtc",
      "tvl": 50901739,
      "watchlist": false
    },
    {
      "ageDays": 1361,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "expectedValue": 6373205,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7607035,
      "growth": 0.95205,
      "impliedValue": 7242278,
      "implied_value_usd": 7242278,
      "launchOdds": 0.88,
      "listedAt": 1677024000,
      "mainChain": "Solana",
      "maturity": 1,
      "name": "marginfi Lending",
      "rank": 84,
      "slug": "marginfi-lending",
      "tvl": 27713022,
      "watchlist": false
    },
    {
      "ageDays": 345,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Ink"
      ],
      "expectedValue": 3827180,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Ink",
        "steps": [
          "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ink gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10142169,
      "growth": 0.98066,
      "impliedValue": 7221094,
      "implied_value_usd": 7221094,
      "launchOdds": 0.53,
      "listedAt": 1764806400,
      "mainChain": "Ink",
      "maturity": 0.72603,
      "name": "Nado Spot",
      "rank": 85,
      "slug": "nado-spot",
      "tvl": 51104757,
      "watchlist": false
    },
    {
      "ageDays": 1276,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 5652909,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7592010,
      "growth": 0.94251,
      "impliedValue": 7155581,
      "implied_value_usd": 7155581,
      "launchOdds": 0.79,
      "listedAt": 1684368000,
      "mainChain": "Ethereum",
      "maturity": 1,
      "name": "NodeDAO",
      "rank": 86,
      "slug": "nodedao",
      "tvl": 27596683,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 2209220,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10239832,
      "growth": 0.94904,
      "impliedValue": 7126517,
      "implied_value_usd": 7126517,
      "launchOdds": 0.31,
      "listedAt": null,
      "mainChain": "Solana",
      "maturity": 0.73333,
      "name": "Gate SOL",
      "rank": 87,
      "slug": "gate-sol",
      "tvl": 52157489,
      "watchlist": false
    },
    {
      "ageDays": 106,
      "breadth": 1.08,
      "category": "Derivatives",
      "chains": [
        "Arbitrum",
        "Binance",
        "Ethereum",
        "Bitcoin",
        "Berachain"
      ],
      "expectedValue": 2116975,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10223714,
      "growth": 1.00058,
      "impliedValue": 7056585,
      "implied_value_usd": 7056585,
      "launchOdds": 0.3,
      "listedAt": 1785456000,
      "mainChain": "Arbitrum",
      "maturity": 0.6387200000000001,
      "name": "AZverse Perps",
      "rank": 88,
      "slug": "azverse-perps",
      "tvl": 51982966,
      "watchlist": false
    },
    {
      "ageDays": 418,
      "breadth": 1.02,
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Sui"
      ],
      "expectedValue": 2817974,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9584199,
      "growth": 0.9574199999999999,
      "impliedValue": 7044935,
      "implied_value_usd": 7044935,
      "launchOdds": 0.4,
      "listedAt": 1758499200,
      "mainChain": "Bitcoin",
      "maturity": 0.7526900000000001,
      "name": "Vishwa",
      "rank": 89,
      "slug": "vishwa",
      "tvl": 45307916,
      "watchlist": false
    },
    {
      "ageDays": 736,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3583031,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8283965,
      "growth": 0.9761,
      "impliedValue": 7025550,
      "implied_value_usd": 7025550,
      "launchOdds": 0.51,
      "listedAt": 1731024000,
      "mainChain": "Solana",
      "maturity": 0.86886,
      "name": "Bitget SOL",
      "rank": 90,
      "slug": "bitget-sol",
      "tvl": 33224299,
      "watchlist": false
    },
    {
      "ageDays": 583,
      "breadth": 1.02,
      "category": "Basis Trading",
      "chains": [
        "Ethereum",
        "Binance"
      ],
      "expectedValue": 3704735,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8428045,
      "growth": 1.0001900000000001,
      "impliedValue": 6990065,
      "implied_value_usd": 6990065,
      "launchOdds": 0.53,
      "listedAt": 1744243200,
      "mainChain": "Ethereum",
      "maturity": 0.8129700000000001,
      "name": "Aegis YUSD",
      "rank": 91,
      "slug": "aegis-yusd",
      "tvl": 34465848,
      "watchlist": false
    },
    {
      "ageDays": 862,
      "breadth": 1.12,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1",
        "Arbitrum",
        "Base",
        "Ethereum",
        "Robinhood Chain",
        "Berachain",
        "Optimism"
      ],
      "expectedValue": 4042204,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6910389,
      "growth": 0.98424,
      "impliedValue": 6969317,
      "implied_value_usd": 6969317,
      "launchOdds": 0.58,
      "listedAt": 1720137600,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.91489,
      "name": "D2 Finance",
      "rank": 92,
      "slug": "d2-finance",
      "tvl": 22590871,
      "watchlist": false
    },
    {
      "ageDays": 340,
      "breadth": 1,
      "category": "Insurance",
      "chains": [
        "Flare"
      ],
      "expectedValue": 2911582,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Flare",
        "steps": [
          "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10157763,
      "growth": 0.94237,
      "impliedValue": 6932337,
      "implied_value_usd": 6932337,
      "launchOdds": 0.42,
      "listedAt": 1765238400,
      "mainChain": "Flare",
      "maturity": 0.7242000000000001,
      "name": "Firelight",
      "rank": 93,
      "slug": "firelight",
      "tvl": 51272081,
      "watchlist": true
    },
    {
      "ageDays": 905,
      "breadth": 1,
      "category": "Basis Trading",
      "chains": [
        "Manta"
      ],
      "expectedValue": 4011511,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Manta",
        "steps": [
          "Get Manta gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Manta gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7452153,
      "growth": 0.99733,
      "impliedValue": 6916399,
      "implied_value_usd": 6916399,
      "launchOdds": 0.58,
      "listedAt": 1716422400,
      "mainChain": "Manta",
      "maturity": 0.93059,
      "name": "Manta CeDeFi",
      "rank": 94,
      "slug": "manta-cedefi",
      "tvl": 26526263,
      "watchlist": false
    },
    {
      "ageDays": 127,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Robinhood Chain"
      ],
      "expectedValue": 2073882,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Robinhood Chain",
        "steps": [
          "Get Robinhood Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Robinhood Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10949637,
      "growth": 0.9767100000000001,
      "impliedValue": 6912941,
      "implied_value_usd": 6912941,
      "launchOdds": 0.3,
      "listedAt": 1783641600,
      "mainChain": "Robinhood Chain",
      "maturity": 0.64639,
      "name": "Arcus Perps",
      "rank": 95,
      "slug": "arcus-perps",
      "tvl": 60151458,
      "watchlist": false
    },
    {
      "ageDays": 325,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3359603,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9930969,
      "growth": 0.96059,
      "impliedValue": 6856333,
      "implied_value_usd": 6856333,
      "launchOdds": 0.49,
      "listedAt": 1766534400,
      "mainChain": "Solana",
      "maturity": 0.71872,
      "name": "Project 0",
      "rank": 96,
      "slug": "project-0",
      "tvl": 48867055,
      "watchlist": false
    },
    {
      "ageDays": 142,
      "breadth": 1,
      "category": "Stablecoin Wrapper",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1845137,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10643189,
      "growth": 0.98499,
      "impliedValue": 6833839,
      "implied_value_usd": 6833839,
      "launchOdds": 0.27,
      "listedAt": 1782345600,
      "mainChain": "Ethereum",
      "maturity": 0.65187,
      "name": "USDCx",
      "rank": 97,
      "slug": "usdcx",
      "tvl": 56626077,
      "watchlist": false
    },
    {
      "ageDays": 207,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Arbitrum"
      ],
      "expectedValue": 2861527,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9746795,
      "growth": 1.0346300000000002,
      "impliedValue": 6813161,
      "implied_value_usd": 6813161,
      "launchOdds": 0.42,
      "listedAt": 1776729600,
      "mainChain": "Arbitrum",
      "maturity": 0.67562,
      "name": "TxFlow Bridge",
      "rank": 98,
      "slug": "txflow-bridge",
      "tvl": 46958993,
      "watchlist": false
    },
    {
      "ageDays": 459,
      "breadth": 1.2,
      "category": "Lending",
      "chains": [
        "Stellar",
        "Ethereum",
        "Bitcoin",
        "Near",
        "Zcash",
        "Ripple",
        "Solana",
        "Flare",
        "Doge",
        "Cardano",
        "Litecoin"
      ],
      "expectedValue": 3334169,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7541891,
      "growth": 0.97939,
      "impliedValue": 6804427,
      "implied_value_usd": 6804427,
      "launchOdds": 0.49,
      "listedAt": 1754956800,
      "mainChain": "Stellar",
      "maturity": 0.76767,
      "name": "Templar Lending",
      "rank": 99,
      "slug": "templar-lending",
      "tvl": 27210513,
      "watchlist": false
    },
    {
      "ageDays": 987,
      "breadth": 1.1,
      "category": "Bridge",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Binance",
        "Base",
        "Arbitrum",
        "Blast"
      ],
      "expectedValue": 3427711,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7194862,
      "growth": 0.8841,
      "impliedValue": 6721002,
      "implied_value_usd": 6721002,
      "launchOdds": 0.51,
      "listedAt": 1709337600,
      "mainChain": "Ethereum",
      "maturity": 0.9605499999999999,
      "name": "Ring Few",
      "rank": 100,
      "slug": "ring-few",
      "tvl": 24615549,
      "watchlist": false
    },
    {
      "ageDays": 1054,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "TON"
      ],
      "expectedValue": 3424666,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "TON",
        "steps": [
          "Get TON gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get TON gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6958465,
      "growth": 0.9796900000000001,
      "impliedValue": 6715032,
      "implied_value_usd": 6715032,
      "launchOdds": 0.51,
      "listedAt": 1703548800,
      "mainChain": "TON",
      "maturity": 0.98502,
      "name": "Stakee",
      "rank": 101,
      "slug": "stakee",
      "tvl": 22926580,
      "watchlist": false
    },
    {
      "ageDays": 915,
      "breadth": 1.04,
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum",
        "Plasma",
        "Berachain"
      ],
      "expectedValue": 3885453,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7750168,
      "growth": 0.88963,
      "impliedValue": 6699057,
      "implied_value_usd": 6699057,
      "launchOdds": 0.58,
      "listedAt": 1715558400,
      "mainChain": "Ethereum",
      "maturity": 0.93425,
      "name": "Origami Finance",
      "rank": 102,
      "slug": "origami-finance",
      "tvl": 28834258,
      "watchlist": false
    },
    {
      "ageDays": 374,
      "breadth": 1.02,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Base"
      ],
      "expectedValue": 2005800,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8900956,
      "growth": 0.99974,
      "impliedValue": 6685998,
      "implied_value_usd": 6685998,
      "launchOdds": 0.3,
      "listedAt": 1762300800,
      "mainChain": "Ethereum",
      "maturity": 0.73662,
      "name": "Makina",
      "rank": 103,
      "slug": "makina",
      "tvl": 38711093,
      "watchlist": false
    },
    {
      "ageDays": 228,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Sui"
      ],
      "expectedValue": 3244642,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.14,
        "mainChain": "Sui",
        "steps": [
          "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10003729,
      "growth": 0.96874,
      "impliedValue": 6621719,
      "implied_value_usd": 6621719,
      "launchOdds": 0.49,
      "listedAt": 1774915200,
      "mainChain": "Sui",
      "maturity": 0.68329,
      "name": "Current",
      "rank": 104,
      "slug": "current",
      "tvl": 49631964,
      "watchlist": false
    },
    {
      "ageDays": 535,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Hyperliquid L1"
      ],
      "expectedValue": 1980892,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8127880,
      "growth": 1.02131,
      "impliedValue": 6602974,
      "implied_value_usd": 6602974,
      "launchOdds": 0.3,
      "listedAt": 1748390400,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.79543,
      "name": "Felix Vaults",
      "rank": 105,
      "slug": "felix-vaults",
      "tvl": 31906510,
      "watchlist": false
    },
    {
      "ageDays": 186,
      "breadth": 1,
      "category": "Governance Incentives",
      "chains": [
        "Mezo"
      ],
      "expectedValue": 2768448,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Mezo",
        "steps": [
          "Get Mezo gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Mezo gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 10375436,
      "growth": 0.95113,
      "impliedValue": 6591543,
      "implied_value_usd": 6591543,
      "launchOdds": 0.42,
      "listedAt": 1778544000,
      "mainChain": "Mezo",
      "maturity": 0.66795,
      "name": "Mezo Earn",
      "rank": 106,
      "slug": "mezo-earn",
      "tvl": 53638061,
      "watchlist": true
    },
    {
      "ageDays": 584,
      "breadth": 1.04,
      "category": "Lending",
      "chains": [
        "Flare",
        "Citrea",
        "Plume Mainnet"
      ],
      "expectedValue": 3224240,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Flare",
        "steps": [
          "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7925099,
      "growth": 0.98158,
      "impliedValue": 6580081,
      "implied_value_usd": 6580081,
      "launchOdds": 0.49,
      "listedAt": 1744156800,
      "mainChain": "Flare",
      "maturity": 0.81333,
      "name": "Mystic Finance Lending",
      "rank": 107,
      "slug": "mystic-finance-lending",
      "tvl": 30236632,
      "watchlist": false
    },
    {
      "ageDays": 842,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Ripple"
      ],
      "expectedValue": 4394735,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Ripple",
        "steps": [
          "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ripple gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7606433,
      "growth": 0.9501499999999999,
      "impliedValue": 6559307,
      "implied_value_usd": 6559307,
      "launchOdds": 0.67,
      "listedAt": 1721865600,
      "mainChain": "Ripple",
      "maturity": 0.90758,
      "name": "XRPL DEX",
      "rank": 108,
      "slug": "xrpl-dex",
      "tvl": 27708356,
      "watchlist": false
    },
    {
      "ageDays": 486,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Hyperliquid L1"
      ],
      "expectedValue": 3822721,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8415248,
      "growth": 0.99023,
      "impliedValue": 6479188,
      "implied_value_usd": 6479188,
      "launchOdds": 0.59,
      "listedAt": 1752624000,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.7775299999999999,
      "name": "Project X",
      "rank": 109,
      "slug": "project-x",
      "tvl": 34354598,
      "watchlist": false
    },
    {
      "ageDays": 905,
      "breadth": 1.12,
      "category": "Lending",
      "chains": [
        "Morph",
        "Ethereum",
        "Binance",
        "Base",
        "Arbitrum",
        "Robinhood Chain",
        "X Layer"
      ],
      "expectedValue": 4525723,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Morph",
        "steps": [
          "Get Morph gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Morph gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6384071,
      "growth": 0.97166,
      "impliedValue": 6465319,
      "implied_value_usd": 6465319,
      "launchOdds": 0.7,
      "listedAt": 1716422400,
      "mainChain": "Morph",
      "maturity": 0.93059,
      "name": "Native Credit Pool",
      "rank": 110,
      "slug": "native-credit-pool",
      "tvl": 19086720,
      "watchlist": false
    },
    {
      "ageDays": 723,
      "breadth": 1.02,
      "category": "Anchor BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "expectedValue": 2545770,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7537225,
      "growth": 0.9580299999999999,
      "impliedValue": 6364426,
      "implied_value_usd": 6364426,
      "launchOdds": 0.4,
      "listedAt": 1732147200,
      "mainChain": "Bitcoin",
      "maturity": 0.86411,
      "name": "Bitlayer YBTC Family",
      "rank": 111,
      "slug": "bitlayer-ybtc-family",
      "tvl": 27174703,
      "watchlist": false
    },
    {
      "ageDays": 1264,
      "breadth": 1.2,
      "category": "Liquidity Manager",
      "chains": [
        "Binance",
        "Katana",
        "Base",
        "Flare",
        "Ethereum",
        "Bittensor EVM",
        "Polygon",
        "Manta",
        "Nibiru",
        "Robinhood Chain",
        "Avalanche",
        "Metis",
        "Mode",
        "Arbitrum",
        "Linea",
        "Hyperliquid L1",
        "Sonic",
        "Zircuit",
        "Sei",
        "Optimism",
        "Celo",
        "Scroll",
        "RSK",
        "Berachain",
        "X Layer",
        "Mantle",
        "Telos",
        "Fantom",
        "Filecoin",
        "Unichain",
        "ApeChain",
        "Taiko",
        "zkLink",
        "Evmos",
        "ThunderCore",
        "Kava",
        "Polygon zkEVM",
        "Astar",
        "Blast",
        "Moonbeam",
        "ZetaChain",
        "Hemi",
        "Saga",
        "Ronin",
        "Soneium"
      ],
      "expectedValue": 5407386,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5470394,
      "growth": 0.9691000000000001,
      "impliedValue": 6361630,
      "implied_value_usd": 6361630,
      "launchOdds": 0.85,
      "listedAt": 1685404800,
      "mainChain": "Binance",
      "maturity": 1,
      "name": "Steer Protocol",
      "rank": 112,
      "slug": "steer-protocol",
      "tvl": 13740727,
      "watchlist": false
    },
    {
      "ageDays": 1059,
      "breadth": 1.02,
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "expectedValue": 3676808,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6544501,
      "growth": 0.96231,
      "impliedValue": 6339324,
      "implied_value_usd": 6339324,
      "launchOdds": 0.58,
      "listedAt": 1703116800,
      "mainChain": "Bitcoin",
      "maturity": 0.98685,
      "name": "Chain Fusion",
      "rank": 113,
      "slug": "chain-fusion",
      "tvl": 20121715,
      "watchlist": false
    },
    {
      "ageDays": 819,
      "breadth": 1,
      "category": "Yield Aggregator",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3669293,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7173052,
      "growth": 0.98085,
      "impliedValue": 6326368,
      "implied_value_usd": 6326368,
      "launchOdds": 0.58,
      "listedAt": 1723852800,
      "mainChain": "Solana",
      "maturity": 0.89918,
      "name": "Lulo",
      "rank": 114,
      "slug": "lulo",
      "tvl": 24457058,
      "watchlist": false
    },
    {
      "ageDays": 642,
      "breadth": 1.1,
      "category": "Yield",
      "chains": [
        "Binance",
        "Story",
        "Sei",
        "Arbitrum",
        "Base",
        "Berachain"
      ],
      "expectedValue": 2187217,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7186895,
      "growth": 0.9472200000000001,
      "impliedValue": 6249192,
      "implied_value_usd": 6249192,
      "launchOdds": 0.35,
      "listedAt": 1739145600,
      "mainChain": "Binance",
      "maturity": 0.8345199999999999,
      "name": "Zoo Finance",
      "rank": 115,
      "slug": "zoo-finance",
      "tvl": 24557589,
      "watchlist": false
    },
    {
      "ageDays": 294,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 2596559,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9255397,
      "growth": 0.94426,
      "impliedValue": 6182283,
      "implied_value_usd": 6182283,
      "launchOdds": 0.42,
      "listedAt": 1769212800,
      "mainChain": "Solana",
      "maturity": 0.7074,
      "name": "STKESOL by SOL Strategies",
      "rank": 116,
      "slug": "stkesol-by-sol-strategies",
      "tvl": 42064631,
      "watchlist": false
    },
    {
      "ageDays": 476,
      "breadth": 1,
      "category": "Basis Trading",
      "chains": [
        "Hyperliquid L1"
      ],
      "expectedValue": 3265419,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7337046,
      "growth": 1.0850899999999999,
      "impliedValue": 6161169,
      "implied_value_usd": 6161169,
      "launchOdds": 0.53,
      "listedAt": 1753488000,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.77388,
      "name": "Liminal Basis",
      "rank": 117,
      "slug": "liminal-basis",
      "tvl": 25662087,
      "watchlist": false
    },
    {
      "ageDays": 414,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Plasma"
      ],
      "expectedValue": 1829138,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Plasma",
        "steps": [
          "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8108480,
      "growth": 1.00095,
      "impliedValue": 6097127,
      "implied_value_usd": 6097127,
      "launchOdds": 0.3,
      "listedAt": 1758844800,
      "mainChain": "Plasma",
      "maturity": 0.7512300000000001,
      "name": "Plasma Saving Vaults",
      "rank": 118,
      "slug": "plasma-saving-vaults",
      "tvl": 31744697,
      "watchlist": false
    },
    {
      "ageDays": 768,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 3090229,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7061408,
      "growth": 0.97449,
      "impliedValue": 6059272,
      "implied_value_usd": 6059272,
      "launchOdds": 0.51,
      "listedAt": 1728259200,
      "mainChain": "Bitcoin",
      "maturity": 0.8805499999999999,
      "name": "ObeliskBTC",
      "rank": 119,
      "slug": "obeliskbtc",
      "tvl": 23654248,
      "watchlist": false
    },
    {
      "ageDays": 173,
      "breadth": 1,
      "category": "Leveraged Farming",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1625283,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 9078048,
      "growth": 0.9998400000000001,
      "impliedValue": 6019567,
      "implied_value_usd": 6019567,
      "launchOdds": 0.27,
      "listedAt": 1779667200,
      "mainChain": "Ethereum",
      "maturity": 0.6632,
      "name": "3F",
      "rank": 120,
      "slug": "3f",
      "tvl": 40368186,
      "watchlist": false
    },
    {
      "ageDays": 33,
      "breadth": 1.2,
      "category": "Dexs",
      "chains": [
        "Ethereum",
        "Robinhood Chain",
        "Binance",
        "Elysium Kinetiq",
        "Base",
        "Polygon",
        "Arbitrum",
        "Avalanche",
        "Hyperliquid L1",
        "Monad",
        "MegaETH"
      ],
      "expectedValue": 1918486,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7195410,
      "growth": 1.1344400000000001,
      "impliedValue": 5995270,
      "implied_value_usd": 5995270,
      "launchOdds": 0.32,
      "listedAt": 1791763200,
      "mainChain": "Ethereum",
      "maturity": 0.61205,
      "name": "Metric V1",
      "rank": 121,
      "slug": "metric-v1",
      "tvl": 24619534,
      "watchlist": false
    },
    {
      "ageDays": 691,
      "breadth": 1.06,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana",
        "Robinhood Chain",
        "Ethereum",
        "Monad"
      ],
      "expectedValue": 1794173,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6733859,
      "growth": 0.9829199999999999,
      "impliedValue": 5980578,
      "implied_value_usd": 5980578,
      "launchOdds": 0.3,
      "listedAt": 1734912000,
      "mainChain": "Solana",
      "maturity": 0.85242,
      "name": "Neutral Trade",
      "rank": 122,
      "slug": "neutral-trade",
      "tvl": 21380669,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Crypto Card Issuer",
      "chains": [
        "Plasma"
      ],
      "expectedValue": 2386801,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Plasma",
        "steps": [
          "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Plasma gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 8130251,
      "growth": 1.00081,
      "impliedValue": 5967002,
      "implied_value_usd": 5967002,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Plasma",
      "maturity": 0.73333,
      "name": "Plasma One",
      "rank": 123,
      "slug": "plasma-one",
      "tvl": 31926318,
      "watchlist": false
    },
    {
      "ageDays": 491,
      "breadth": 1.02,
      "category": "Options Vault",
      "chains": [
        "Hyperliquid L1",
        "Ethereum"
      ],
      "expectedValue": 2362249,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7702245,
      "growth": 0.9645199999999999,
      "impliedValue": 5905622,
      "implied_value_usd": 5905622,
      "launchOdds": 0.4,
      "listedAt": 1752192000,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.77936,
      "name": "Rysk V12",
      "rank": 124,
      "slug": "rysk-v12",
      "tvl": 28456225,
      "watchlist": false
    },
    {
      "ageDays": 430,
      "breadth": 1.1,
      "category": "RWA",
      "chains": [
        "Stable",
        "Ethereum",
        "Arbitrum",
        "Base",
        "Monad",
        "Solana"
      ],
      "expectedValue": 2743977,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stable",
        "steps": [
          "Get Stable gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stable gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5094674,
      "growth": 1.37605,
      "impliedValue": 5838250,
      "implied_value_usd": 5838250,
      "launchOdds": 0.47,
      "listedAt": 1757462400,
      "mainChain": "Stable",
      "maturity": 0.7570800000000001,
      "name": "Theo Network thBill",
      "rank": 125,
      "slug": "theo-network-thbill",
      "tvl": 11810283,
      "watchlist": false
    },
    {
      "ageDays": 73,
      "breadth": 1.02,
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum"
      ],
      "expectedValue": 1096056,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6879129,
      "growth": 1.31192,
      "impliedValue": 5768716,
      "implied_value_usd": 5768716,
      "launchOdds": 0.19,
      "listedAt": 1788307200,
      "mainChain": "Monad",
      "maturity": 0.62667,
      "name": "August Digital",
      "rank": 126,
      "slug": "august-digital",
      "tvl": 22373995,
      "watchlist": false
    },
    {
      "ageDays": 473,
      "breadth": 1,
      "category": "Dual-Token Stablecoin",
      "chains": [
        "Solana"
      ],
      "expectedValue": 2261370,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7792853,
      "growth": 0.93876,
      "impliedValue": 5653425,
      "implied_value_usd": 5653425,
      "launchOdds": 0.4,
      "listedAt": 1753747200,
      "mainChain": "Solana",
      "maturity": 0.77279,
      "name": "Hylo Protocol",
      "rank": 127,
      "slug": "hylo-protocol",
      "tvl": 29173196,
      "watchlist": false
    },
    {
      "ageDays": 1037,
      "breadth": 1,
      "category": "Dual-Token Stablecoin",
      "chains": [
        "RSK"
      ],
      "expectedValue": 3269223,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "RSK",
        "steps": [
          "Get RSK gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get RSK gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5991539,
      "growth": 0.96112,
      "impliedValue": 5636592,
      "implied_value_usd": 5636592,
      "launchOdds": 0.58,
      "listedAt": 1705017600,
      "mainChain": "RSK",
      "maturity": 0.97881,
      "name": "RIF ON CHAIN",
      "rank": 128,
      "slug": "rif-on-chain",
      "tvl": 16676100,
      "watchlist": false
    },
    {
      "ageDays": 1212,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "expectedValue": 4616013,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.21,
        "mainChain": "Mantle",
        "steps": [
          "Get Mantle gas (0.21 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Mantle gas (0.21 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5723132,
      "growth": 0.9836,
      "impliedValue": 5629284,
      "implied_value_usd": 5629284,
      "launchOdds": 0.82,
      "listedAt": 1689897600,
      "mainChain": "Mantle",
      "maturity": 1,
      "name": "Agni Finance",
      "rank": 129,
      "slug": "agni-finance",
      "tvl": 15126696,
      "watchlist": false
    },
    {
      "ageDays": 705,
      "breadth": 1.04,
      "category": "RWA",
      "chains": [
        "Ethereum",
        "Base",
        "Celo"
      ],
      "expectedValue": 2560143,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7634693,
      "growth": 0.8,
      "impliedValue": 5447113,
      "implied_value_usd": 5447113,
      "launchOdds": 0.47,
      "listedAt": 1733702400,
      "mainChain": "Ethereum",
      "maturity": 0.85753,
      "name": "Anemoy Capital",
      "rank": 130,
      "slug": "anemoy-capital",
      "tvl": 27927845,
      "watchlist": false
    },
    {
      "ageDays": 261,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Aptos"
      ],
      "expectedValue": 1140402,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.14,
        "mainChain": "Aptos",
        "steps": [
          "Get Aptos gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Aptos gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7802882,
      "growth": 1.00089,
      "impliedValue": 5430485,
      "implied_value_usd": 5430485,
      "launchOdds": 0.21,
      "listedAt": 1772064000,
      "mainChain": "Aptos",
      "maturity": 0.6953400000000001,
      "name": "Decibel",
      "rank": 131,
      "slug": "decibel",
      "tvl": 29253135,
      "watchlist": false
    },
    {
      "ageDays": 130,
      "breadth": 1.02,
      "category": "Yield",
      "chains": [
        "Provenance",
        "Ethereum"
      ],
      "expectedValue": 1623442,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Provenance",
        "steps": [
          "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Provenance gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5852687,
      "growth": 1.4,
      "impliedValue": 5411475,
      "implied_value_usd": 5411475,
      "launchOdds": 0.3,
      "listedAt": 1783382400,
      "mainChain": "Provenance",
      "maturity": 0.64749,
      "name": "NUVA",
      "rank": 132,
      "slug": "nuva",
      "tvl": 15864571,
      "watchlist": false
    },
    {
      "ageDays": 491,
      "breadth": 1,
      "category": "Chain",
      "chains": [
        "XION"
      ],
      "expectedValue": 2098114,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "XION",
        "steps": [
          "Get XION gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get XION gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6827744,
      "growth": 0.98572,
      "impliedValue": 5245285,
      "implied_value_usd": 5245285,
      "launchOdds": 0.4,
      "listedAt": 1752192000,
      "mainChain": "XION",
      "maturity": 0.77936,
      "name": "XION Finance",
      "rank": 133,
      "slug": "xion-finance",
      "tvl": 22019898,
      "watchlist": false
    },
    {
      "ageDays": 432,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Sui"
      ],
      "expectedValue": 1928176,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.14,
        "mainChain": "Sui",
        "steps": [
          "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7124025,
      "growth": 0.9652999999999999,
      "impliedValue": 5211288,
      "implied_value_usd": 5211288,
      "launchOdds": 0.37,
      "listedAt": 1757289600,
      "mainChain": "Sui",
      "maturity": 0.75781,
      "name": "Bucket Protocol V2",
      "rank": 134,
      "slug": "bucket-protocol-v2",
      "tvl": 24102761,
      "watchlist": false
    },
    {
      "ageDays": 122,
      "breadth": 1.04,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Monad",
        "Sei"
      ],
      "expectedValue": 969667,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7687354,
      "growth": 0.99036,
      "impliedValue": 5103512,
      "implied_value_usd": 5103512,
      "launchOdds": 0.19,
      "listedAt": 1784073600,
      "mainChain": "Ethereum",
      "maturity": 0.6445700000000001,
      "name": "Y10K Capital",
      "rank": 135,
      "slug": "y10k-capital",
      "tvl": 28339301,
      "watchlist": false
    },
    {
      "ageDays": 1227,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Sui"
      ],
      "expectedValue": 4220119,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.14,
        "mainChain": "Sui",
        "steps": [
          "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5269617,
      "growth": 0.96487,
      "impliedValue": 5084481,
      "implied_value_usd": 5084481,
      "launchOdds": 0.83,
      "listedAt": 1688601600,
      "mainChain": "Sui",
      "maturity": 1,
      "name": "Bucket CDP",
      "rank": 136,
      "slug": "bucket-cdp",
      "tvl": 12689880,
      "watchlist": false
    },
    {
      "ageDays": 731,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "expectedValue": 3386843,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4503463,
      "growth": 1.2946099999999998,
      "impliedValue": 5054990,
      "implied_value_usd": 5054990,
      "launchOdds": 0.67,
      "listedAt": 1731456000,
      "mainChain": "Solana",
      "maturity": 0.86703,
      "name": "Manifest Trade",
      "rank": 137,
      "slug": "manifest-trade",
      "tvl": 9084105,
      "watchlist": false
    },
    {
      "ageDays": 82,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "BOT Chain"
      ],
      "expectedValue": 1601309,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "BOT Chain",
        "steps": [
          "Get BOT Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get BOT Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7962861,
      "growth": 0.99758,
      "impliedValue": 5004090,
      "implied_value_usd": 5004090,
      "launchOdds": 0.32,
      "listedAt": 1787529600,
      "mainChain": "BOT Chain",
      "maturity": 0.62995,
      "name": "BDEX V3",
      "rank": 138,
      "slug": "bdex-v3",
      "tvl": 30543993,
      "watchlist": false
    },
    {
      "ageDays": 386,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1495569,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7094431,
      "growth": 0.9482999999999999,
      "impliedValue": 4985229,
      "implied_value_usd": 4985229,
      "launchOdds": 0.3,
      "listedAt": 1761264000,
      "mainChain": "Ethereum",
      "maturity": 0.741,
      "name": "Avant avETH",
      "rank": 139,
      "slug": "avant-aveth",
      "tvl": 23890230,
      "watchlist": false
    },
    {
      "ageDays": 43,
      "breadth": 1.04,
      "category": "Basis Trading",
      "chains": [
        "Arbitrum",
        "Ethereum",
        "Aleo"
      ],
      "expectedValue": 1343957,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7673525,
      "growth": 1.01302,
      "impliedValue": 4977618,
      "implied_value_usd": 4977618,
      "launchOdds": 0.27,
      "listedAt": 1790899200,
      "mainChain": "Arbitrum",
      "maturity": 0.6157100000000001,
      "name": "Drakewell",
      "rank": 140,
      "slug": "drakewell",
      "tvl": 28230939,
      "watchlist": false
    },
    {
      "ageDays": 585,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Hyperliquid L1"
      ],
      "expectedValue": 1833474,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6353880,
      "growth": 0.95845,
      "impliedValue": 4955334,
      "implied_value_usd": 4955334,
      "launchOdds": 0.37,
      "listedAt": 1744070400,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.8137000000000001,
      "name": "Felix CDP",
      "rank": 141,
      "slug": "felix-cdp",
      "tvl": 18895180,
      "watchlist": false
    },
    {
      "ageDays": 1516,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Binance"
      ],
      "expectedValue": 4049897,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5082743,
      "growth": 0.9717,
      "impliedValue": 4938899,
      "implied_value_usd": 4938899,
      "launchOdds": 0.82,
      "listedAt": 1663632000,
      "mainChain": "Binance",
      "maturity": 1,
      "name": "FstSwap",
      "rank": 142,
      "slug": "fstswap",
      "tvl": 11751516,
      "watchlist": false
    },
    {
      "ageDays": 780,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "zkSync Era"
      ],
      "expectedValue": 2458449,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "zkSync Era",
        "steps": [
          "Get zkSync Era gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get zkSync Era gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5554562,
      "growth": 1.0003,
      "impliedValue": 4916899,
      "implied_value_usd": 4916899,
      "launchOdds": 0.5,
      "listedAt": 1727222400,
      "mainChain": "zkSync Era",
      "maturity": 0.88493,
      "name": "Sygnum FIUSD Liquidity Fund",
      "rank": 143,
      "slug": "sygnum-fiusd-liquidity-fund",
      "tvl": 14194453,
      "watchlist": false
    },
    {
      "ageDays": 677,
      "breadth": 1.2,
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Base",
        "Arbitrum",
        "Plume Mainnet",
        "Sonic",
        "Binance",
        "Optimism",
        "Plasma",
        "Katana",
        "TAC",
        "Saga",
        "Avalanche",
        "Linea"
      ],
      "expectedValue": 1662248,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4876479,
      "growth": 0.98603,
      "impliedValue": 4888965,
      "implied_value_usd": 4888965,
      "launchOdds": 0.34,
      "listedAt": 1736121600,
      "mainChain": "Ethereum",
      "maturity": 0.8473099999999999,
      "name": "YieldFi",
      "rank": 144,
      "slug": "yieldfi",
      "tvl": 10760030,
      "watchlist": false
    },
    {
      "ageDays": 730,
      "breadth": 1.06,
      "category": "CeDeFi",
      "chains": [
        "Binance",
        "Op_Bnb",
        "Arbitrum",
        "Ethereum"
      ],
      "expectedValue": 2819183,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5290776,
      "growth": 1.00004,
      "impliedValue": 4860660,
      "implied_value_usd": 4860660,
      "launchOdds": 0.58,
      "listedAt": 1731542400,
      "mainChain": "Binance",
      "maturity": 0.8666699999999999,
      "name": "Goose",
      "rank": 145,
      "slug": "goose",
      "tvl": 12798539,
      "watchlist": false
    },
    {
      "ageDays": 565,
      "breadth": 1,
      "category": "Yield Aggregator",
      "chains": [
        "Hyperliquid L1"
      ],
      "expectedValue": 1652065,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6147816,
      "growth": 0.98012,
      "impliedValue": 4859014,
      "implied_value_usd": 4859014,
      "launchOdds": 0.34,
      "listedAt": 1745798400,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.8063899999999999,
      "name": "Hyperbeat Earn",
      "rank": 146,
      "slug": "hyperbeat-earn",
      "tvl": 17615173,
      "watchlist": false
    },
    {
      "ageDays": 766,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Arbitrum"
      ],
      "expectedValue": 2423269,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5508572,
      "growth": 1,
      "impliedValue": 4846537,
      "implied_value_usd": 4846537,
      "launchOdds": 0.5,
      "listedAt": 1728432000,
      "mainChain": "Arbitrum",
      "maturity": 0.87982,
      "name": "Estate Protocol",
      "rank": 147,
      "slug": "estate-protocol",
      "tvl": 13945568,
      "watchlist": false
    },
    {
      "ageDays": 291,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2363588,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6525713,
      "growth": 1.04654,
      "impliedValue": 4823649,
      "implied_value_usd": 4823649,
      "launchOdds": 0.49,
      "listedAt": 1769472000,
      "mainChain": "Ethereum",
      "maturity": 0.7062999999999999,
      "name": "Fira",
      "rank": 148,
      "slug": "fira",
      "tvl": 19999009,
      "watchlist": false
    },
    {
      "ageDays": 425,
      "breadth": 1,
      "category": "Staking Pool",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1783725,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol and hold the position for the season",
          "Claim or restake the rewards once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol and hold the position for the season",
        "Claim or restake the rewards once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6840378,
      "growth": 0.93316,
      "impliedValue": 4820878,
      "implied_value_usd": 4820878,
      "launchOdds": 0.37,
      "listedAt": 1757894400,
      "mainChain": "Solana",
      "maturity": 0.75525,
      "name": "Adrastea Validator",
      "rank": 149,
      "slug": "adrastea-validator",
      "tvl": 22106682,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.06,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Avalanche",
        "Base",
        "Unichain"
      ],
      "expectedValue": 1253276,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5883044,
      "growth": 0.96821,
      "impliedValue": 4820292,
      "implied_value_usd": 4820292,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Ethereum",
      "maturity": 0.79836,
      "name": "9Summits",
      "rank": 150,
      "slug": "9summits",
      "tvl": 16040161,
      "watchlist": false
    },
    {
      "ageDays": 295,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1008865,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6914583,
      "growth": 0.98166,
      "impliedValue": 4804119,
      "implied_value_usd": 4804119,
      "launchOdds": 0.21,
      "listedAt": 1769126400,
      "mainChain": "Solana",
      "maturity": 0.70776,
      "name": "GMX Solana",
      "rank": 151,
      "slug": "gmx-solana",
      "tvl": 22620052,
      "watchlist": false
    },
    {
      "ageDays": 510,
      "breadth": 1,
      "category": "Farm",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1910369,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6150807,
      "growth": 0.9875,
      "impliedValue": 4775924,
      "implied_value_usd": 4775924,
      "launchOdds": 0.4,
      "listedAt": 1750550400,
      "mainChain": "Ethereum",
      "maturity": 0.7863,
      "name": "Katana Pre-Launch",
      "rank": 152,
      "slug": "katana-pre-launch",
      "tvl": 17633413,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1239763,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5909527,
      "growth": 1.01069,
      "impliedValue": 4768321,
      "implied_value_usd": 4768321,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Ethereum",
      "maturity": 0.79836,
      "name": "Hakutora",
      "rank": 153,
      "slug": "hakutora",
      "tvl": 16194180,
      "watchlist": false
    },
    {
      "ageDays": 231,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "expectedValue": 981359,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6900561,
      "growth": 0.98952,
      "impliedValue": 4673139,
      "implied_value_usd": 4673139,
      "launchOdds": 0.21,
      "listedAt": 1774656000,
      "mainChain": "Solana",
      "maturity": 0.68438,
      "name": "Phoenix Perp",
      "rank": 154,
      "slug": "phoenix-perp",
      "tvl": 22522562,
      "watchlist": false
    },
    {
      "ageDays": 151,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bittensor"
      ],
      "expectedValue": 1261261,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Bittensor",
        "steps": [
          "Get Bittensor gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bittensor gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7288015,
      "growth": 0.97833,
      "impliedValue": 4671337,
      "implied_value_usd": 4671337,
      "launchOdds": 0.27,
      "listedAt": 1781568000,
      "mainChain": "Bittensor",
      "maturity": 0.65516,
      "name": "wTAO",
      "rank": 155,
      "slug": "wtao",
      "tvl": 25298588,
      "watchlist": false
    },
    {
      "ageDays": 437,
      "breadth": 1,
      "category": "Uncollateralized Lending",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1855197,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5524371,
      "growth": 1.1052,
      "impliedValue": 4637991,
      "implied_value_usd": 4637991,
      "launchOdds": 0.4,
      "listedAt": 1756857600,
      "mainChain": "Ethereum",
      "maturity": 0.75963,
      "name": "3Jane Lending",
      "rank": 156,
      "slug": "3jane-lending",
      "tvl": 14030807,
      "watchlist": false
    },
    {
      "ageDays": 72,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Monad"
      ],
      "expectedValue": 875820,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6782402,
      "growth": 1.0851600000000001,
      "impliedValue": 4609578,
      "implied_value_usd": 4609578,
      "launchOdds": 0.19,
      "listedAt": 1788393600,
      "mainChain": "Monad",
      "maturity": 0.6263,
      "name": "Gamma Research",
      "rank": 157,
      "slug": "gamma-research",
      "tvl": 21709938,
      "watchlist": false
    },
    {
      "ageDays": 795,
      "breadth": 1.02,
      "category": "Prediction Market",
      "chains": [
        "Binance",
        "Blast"
      ],
      "expectedValue": 2654001,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Take a small position in a live market and hold it to resolution",
          "Trade a second market in a different category so the activity is not one bet",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Take a small position in a live market and hold it to resolution",
        "Trade a second market in a different category so the activity is not one bet",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4855660,
      "growth": 1.03761,
      "impliedValue": 4575864,
      "implied_value_usd": 4575864,
      "launchOdds": 0.58,
      "listedAt": 1725926400,
      "mainChain": "Binance",
      "maturity": 0.8904099999999999,
      "name": "Predict Fun",
      "rank": 158,
      "slug": "predict-fun",
      "tvl": 10662527,
      "watchlist": false
    },
    {
      "ageDays": 32,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1210971,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7186844,
      "growth": 1.02024,
      "impliedValue": 4485079,
      "implied_value_usd": 4485079,
      "launchOdds": 0.27,
      "listedAt": 1791849600,
      "mainChain": "Solana",
      "maturity": 0.6116900000000001,
      "name": "Pacifica Bridge",
      "rank": 159,
      "slug": "pacifica-bridge",
      "tvl": 24557221,
      "watchlist": false
    },
    {
      "ageDays": 192,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "RISE"
      ],
      "expectedValue": 941690,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "RISE",
        "steps": [
          "Get RISE gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get RISE gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6759392,
      "growth": 0.9899600000000001,
      "impliedValue": 4484238,
      "implied_value_usd": 4484238,
      "launchOdds": 0.21,
      "listedAt": 1778025600,
      "mainChain": "RISE",
      "maturity": 0.67014,
      "name": "RISEx",
      "rank": 160,
      "slug": "risex",
      "tvl": 21553525,
      "watchlist": false
    },
    {
      "ageDays": 614,
      "breadth": 1.02,
      "category": "Yield",
      "chains": [
        "Hyperliquid L1",
        "Hibachi"
      ],
      "expectedValue": 1564195,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Hyperliquid L1",
        "steps": [
          "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Hyperliquid L1 gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5294644,
      "growth": 1.00393,
      "impliedValue": 4469130,
      "implied_value_usd": 4469130,
      "launchOdds": 0.35,
      "listedAt": 1741564800,
      "mainChain": "Hyperliquid L1",
      "maturity": 0.82429,
      "name": "GrowiHF",
      "rank": 161,
      "slug": "growihf",
      "tvl": 12818453,
      "watchlist": false
    },
    {
      "ageDays": 389,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1337457,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6275841,
      "growth": 0.95725,
      "impliedValue": 4458189,
      "implied_value_usd": 4458189,
      "launchOdds": 0.3,
      "listedAt": 1761004800,
      "mainChain": "Ethereum",
      "maturity": 0.7421,
      "name": "UltraYield Vaults",
      "rank": 162,
      "slug": "ultrayield-vaults",
      "tvl": 18404824,
      "watchlist": false
    },
    {
      "ageDays": 72,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 838995,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6911516,
      "growth": 1.02011,
      "impliedValue": 4415763,
      "implied_value_usd": 4415763,
      "launchOdds": 0.19,
      "listedAt": 1788393600,
      "mainChain": "Ethereum",
      "maturity": 0.6263,
      "name": "Waterline",
      "rank": 163,
      "slug": "waterline",
      "tvl": 22598710,
      "watchlist": false
    },
    {
      "ageDays": 276,
      "breadth": 1,
      "category": "Yield Aggregator",
      "chains": [
        "Stellar"
      ],
      "expectedValue": 1840042,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6292509,
      "growth": 0.99345,
      "impliedValue": 4381052,
      "implied_value_usd": 4381052,
      "launchOdds": 0.42,
      "listedAt": 1770768000,
      "mainChain": "Stellar",
      "maturity": 0.70082,
      "name": "DeFindex",
      "rank": 164,
      "slug": "defindex",
      "tvl": 18508985,
      "watchlist": false
    },
    {
      "ageDays": 1017,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Polygon"
      ],
      "expectedValue": 2177349,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.14,
        "mainChain": "Polygon",
        "steps": [
          "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4482359,
      "growth": 1.00001,
      "impliedValue": 4354698,
      "implied_value_usd": 4354698,
      "launchOdds": 0.5,
      "listedAt": 1706745600,
      "mainChain": "Polygon",
      "maturity": 0.97151,
      "name": "Binaryx Platform",
      "rank": 165,
      "slug": "binaryx-platform",
      "tvl": 8993770,
      "watchlist": false
    },
    {
      "ageDays": 318,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1821518,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6084685,
      "growth": 0.99525,
      "impliedValue": 4336948,
      "implied_value_usd": 4336948,
      "launchOdds": 0.42,
      "listedAt": 1767139200,
      "mainChain": "Solana",
      "maturity": 0.71616,
      "name": "Perena Vaults",
      "rank": 166,
      "slug": "perena-vaults",
      "tvl": 17232534,
      "watchlist": false
    },
    {
      "ageDays": 374,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1514723,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6236655,
      "growth": 0.94204,
      "impliedValue": 4327780,
      "implied_value_usd": 4327780,
      "launchOdds": 0.35,
      "listedAt": 1762300800,
      "mainChain": "Ethereum",
      "maturity": 0.73662,
      "name": "RockSolid Network",
      "rank": 167,
      "slug": "rocksolid-network",
      "tvl": 18161180,
      "watchlist": false
    },
    {
      "ageDays": 745,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 2205021,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5187683,
      "growth": 0.95561,
      "impliedValue": 4323570,
      "implied_value_usd": 4323570,
      "launchOdds": 0.51,
      "listedAt": 1730246400,
      "mainChain": "Ethereum",
      "maturity": 0.87215,
      "name": "Morph Bridge",
      "rank": 168,
      "slug": "morph-bridge",
      "tvl": 12273756,
      "watchlist": false
    },
    {
      "ageDays": 73,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 810093,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 7649708,
      "growth": 0.8894099999999999,
      "impliedValue": 4263650,
      "implied_value_usd": 4263650,
      "launchOdds": 0.19,
      "listedAt": 1788307200,
      "mainChain": "Ethereum",
      "maturity": 0.62667,
      "name": "Flowdesk",
      "rank": 169,
      "slug": "flowdesk",
      "tvl": 28044836,
      "watchlist": false
    },
    {
      "ageDays": 528,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Stellar"
      ],
      "expectedValue": 2484918,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5400583,
      "growth": 0.9835900000000001,
      "impliedValue": 4211726,
      "implied_value_usd": 4211726,
      "launchOdds": 0.59,
      "listedAt": 1748995200,
      "mainChain": "Stellar",
      "maturity": 0.79288,
      "name": "Stellar DEX",
      "rank": 170,
      "slug": "stellar-dex",
      "tvl": 13370320,
      "watchlist": false
    },
    {
      "ageDays": 823,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Reya Network"
      ],
      "expectedValue": 2424920,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Reya Network",
        "steps": [
          "Get Reya Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Reya Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4666937,
      "growth": 0.9946900000000001,
      "impliedValue": 4180896,
      "implied_value_usd": 4180896,
      "launchOdds": 0.58,
      "listedAt": 1723507200,
      "mainChain": "Reya Network",
      "maturity": 0.90064,
      "name": "Reya Perps",
      "rank": 171,
      "slug": "reya-perps",
      "tvl": 9800082,
      "watchlist": false
    },
    {
      "ageDays": 103,
      "breadth": 1.02,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Ethereum",
        "Monad"
      ],
      "expectedValue": 1128227,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6555599,
      "growth": 0.9800599999999999,
      "impliedValue": 4178618,
      "implied_value_usd": 4178618,
      "launchOdds": 0.27,
      "listedAt": 1785715200,
      "mainChain": "Ethereum",
      "maturity": 0.63763,
      "name": "Agua",
      "rank": 172,
      "slug": "agua",
      "tvl": 20194381,
      "watchlist": false
    },
    {
      "ageDays": 892,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Flare"
      ],
      "expectedValue": 2123374,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Flare",
        "steps": [
          "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4784762,
      "growth": 0.9398500000000001,
      "impliedValue": 4163478,
      "implied_value_usd": 4163478,
      "launchOdds": 0.51,
      "listedAt": 1717545600,
      "mainChain": "Flare",
      "maturity": 0.92584,
      "name": "Sceptre Liquid",
      "rank": 173,
      "slug": "sceptre-liquid",
      "tvl": 10334007,
      "watchlist": false
    },
    {
      "ageDays": 226,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Tempo"
      ],
      "expectedValue": 2205370,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Tempo",
        "steps": [
          "Get Tempo gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Tempo gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6053258,
      "growth": 1.00711,
      "impliedValue": 4161075,
      "implied_value_usd": 4161075,
      "launchOdds": 0.53,
      "listedAt": 1775088000,
      "mainChain": "Tempo",
      "maturity": 0.68256,
      "name": "Tempo Stablecoin Dex",
      "rank": 174,
      "slug": "tempo-stablecoin-dex",
      "tvl": 17043713,
      "watchlist": false
    },
    {
      "ageDays": 394,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1456114,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5682642,
      "growth": 0.98412,
      "impliedValue": 4160326,
      "implied_value_usd": 4160326,
      "launchOdds": 0.35,
      "listedAt": 1760572800,
      "mainChain": "Ethereum",
      "maturity": 0.74393,
      "name": "Strata Markets",
      "rank": 175,
      "slug": "strata-markets",
      "tvl": 14899908,
      "watchlist": false
    },
    {
      "ageDays": 1328,
      "breadth": 1.06,
      "category": "Dexs",
      "chains": [
        "zkSync Era",
        "Linea",
        "Scroll",
        "Sophon"
      ],
      "expectedValue": 3406051,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "zkSync Era",
        "steps": [
          "Get zkSync Era gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get zkSync Era gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4054991,
      "growth": 0.96637,
      "impliedValue": 4153721,
      "implied_value_usd": 4153721,
      "launchOdds": 0.82,
      "listedAt": 1679875200,
      "mainChain": "zkSync Era",
      "maturity": 1,
      "name": "SyncSwap",
      "rank": 176,
      "slug": "syncswap",
      "tvl": 7266961,
      "watchlist": false
    },
    {
      "ageDays": 438,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1282584,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5794154,
      "growth": 0.93955,
      "impliedValue": 4137367,
      "implied_value_usd": 4137367,
      "launchOdds": 0.31,
      "listedAt": 1756771200,
      "mainChain": "Solana",
      "maturity": 0.76,
      "name": "Hylo LSTs",
      "rank": 177,
      "slug": "hylo-lsts",
      "tvl": 15528891,
      "watchlist": false
    },
    {
      "ageDays": 1685,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Proton"
      ],
      "expectedValue": 3370125,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Proton",
        "steps": [
          "Get Proton gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Proton gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4036003,
      "growth": 1.01831,
      "impliedValue": 4109909,
      "implied_value_usd": 4109909,
      "launchOdds": 0.82,
      "listedAt": 1649030400,
      "mainChain": "Proton",
      "maturity": 1,
      "name": "MetalX Swap",
      "rank": 178,
      "slug": "metalx-swap",
      "tvl": 7194753,
      "watchlist": false
    },
    {
      "ageDays": 535,
      "breadth": 1.14,
      "category": "CDP",
      "chains": [
        "Bitcoin",
        "Ethereum",
        "Hemi",
        "CORE",
        "Sonic",
        "Plume Mainnet",
        "Binance",
        "Goat"
      ],
      "expectedValue": 1515180,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4634863,
      "growth": 0.97435,
      "impliedValue": 4095080,
      "implied_value_usd": 4095080,
      "launchOdds": 0.37,
      "listedAt": 1748390400,
      "mainChain": "Bitcoin",
      "maturity": 0.79543,
      "name": "BIMA CDP",
      "rank": 179,
      "slug": "bima-cdp",
      "tvl": 9657334,
      "watchlist": false
    },
    {
      "ageDays": 80,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1297778,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6526123,
      "growth": 0.98762,
      "impliedValue": 4055555,
      "implied_value_usd": 4055555,
      "launchOdds": 0.32,
      "listedAt": 1787702400,
      "mainChain": "Solana",
      "maturity": 0.62922,
      "name": "BisonFi",
      "rank": 180,
      "slug": "bisonfi",
      "tvl": 20001683,
      "watchlist": false
    },
    {
      "ageDays": 395,
      "breadth": 1,
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1377001,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5441912,
      "growth": 0.99991,
      "impliedValue": 4050004,
      "implied_value_usd": 4050004,
      "launchOdds": 0.34,
      "listedAt": 1760486400,
      "mainChain": "Ethereum",
      "maturity": 0.74429,
      "name": "Syntropia",
      "rank": 181,
      "slug": "syntropia",
      "tvl": 13588961,
      "watchlist": false
    },
    {
      "ageDays": 56,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 768654,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6539387,
      "growth": 0.9970800000000001,
      "impliedValue": 4045547,
      "implied_value_usd": 4045547,
      "launchOdds": 0.19,
      "listedAt": 1789776000,
      "mainChain": "Ethereum",
      "maturity": 0.62046,
      "name": "NEMO Trading",
      "rank": 182,
      "slug": "nemo-trading",
      "tvl": 20088275,
      "watchlist": false
    },
    {
      "ageDays": 1524,
      "breadth": 1.2,
      "category": "Bridge",
      "chains": [
        "Ethereum",
        "Ripple",
        "Cardano",
        "Bitcoin",
        "Arbitrum",
        "Solana",
        "Binance",
        "Optimism",
        "Avalanche",
        "Polygon",
        "Base",
        "Wanchain",
        "Metis",
        "zkSync Era",
        "Celo",
        "Linea",
        "Litecoin",
        "X Layer",
        "Astar",
        "XDC",
        "Doge",
        "Fantom",
        "Op_Bnb",
        "Noble",
        "Moonriver",
        "Moonbeam",
        "Tron",
        "OKExChain",
        "Telos",
        "FunctionX",
        "Blast",
        "Polygon zkEVM",
        "Bitrock",
        "Energi",
        "Odyssey",
        "Songbird"
      ],
      "expectedValue": 3354988,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3462856,
      "growth": 0.97274,
      "impliedValue": 4042154,
      "implied_value_usd": 4042154,
      "launchOdds": 0.83,
      "listedAt": 1662940800,
      "mainChain": "Ethereum",
      "maturity": 1,
      "name": "Wan Bridge",
      "rank": 183,
      "slug": "wan-bridge",
      "tvl": 5193861,
      "watchlist": false
    },
    {
      "ageDays": 26,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1279309,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6113608,
      "growth": 1.0728900000000001,
      "impliedValue": 3997841,
      "implied_value_usd": 3997841,
      "launchOdds": 0.32,
      "listedAt": 1792368000,
      "mainChain": "Ethereum",
      "maturity": 0.6095,
      "name": "CommunityV3",
      "rank": 184,
      "slug": "communityv3",
      "tvl": 17407286,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.2,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Hyperliquid L1",
        "Base",
        "Sui",
        "Avalanche",
        "Arbitrum",
        "Unichain",
        "Sonic",
        "Polygon",
        "Plume",
        "Berachain",
        "Binance"
      ],
      "expectedValue": 1026431,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4321432,
      "growth": 0.95357,
      "impliedValue": 3947811,
      "implied_value_usd": 3947811,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Ethereum",
      "maturity": 0.79836,
      "name": "MEV Capital",
      "rank": 185,
      "slug": "mev-capital",
      "tvl": 8320641,
      "watchlist": false
    },
    {
      "ageDays": 829,
      "breadth": 1.02,
      "category": "Bridge",
      "chains": [
        "BSquared",
        "Bitcoin"
      ],
      "expectedValue": 2012368,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "BSquared",
        "steps": [
          "Get BSquared gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get BSquared gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4467959,
      "growth": 0.95901,
      "impliedValue": 3945819,
      "implied_value_usd": 3945819,
      "launchOdds": 0.51,
      "listedAt": 1722988800,
      "mainChain": "BSquared",
      "maturity": 0.90283,
      "name": "Echo Bridge",
      "rank": 186,
      "slug": "echo-bridge",
      "tvl": 8932407,
      "watchlist": false
    },
    {
      "ageDays": 1833,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Ronin"
      ],
      "expectedValue": 3232320,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Ronin",
        "steps": [
          "Get Ronin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ronin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4107756,
      "growth": 0.95961,
      "impliedValue": 3941853,
      "implied_value_usd": 3941853,
      "launchOdds": 0.82,
      "listedAt": 1636243200,
      "mainChain": "Ronin",
      "maturity": 1,
      "name": "Katana DEX",
      "rank": 187,
      "slug": "katana-dex",
      "tvl": 7469630,
      "watchlist": false
    },
    {
      "ageDays": 1545,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Mixin"
      ],
      "expectedValue": 3099506,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Mixin",
        "steps": [
          "Get Mixin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Mixin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4112769,
      "growth": 0.95396,
      "impliedValue": 3923425,
      "implied_value_usd": 3923425,
      "launchOdds": 0.79,
      "listedAt": 1661126400,
      "mainChain": "Mixin",
      "maturity": 1,
      "name": "ExinPool",
      "rank": 188,
      "slug": "exinpool",
      "tvl": 7489041,
      "watchlist": false
    },
    {
      "ageDays": 604,
      "breadth": 1,
      "category": "Staking Pool",
      "chains": [
        "Qubic"
      ],
      "expectedValue": 1444593,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Qubic",
        "steps": [
          "Get Qubic gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol and hold the position for the season",
          "Claim or restake the rewards once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Qubic gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol and hold the position for the season",
        "Claim or restake the rewards once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4925600,
      "growth": 0.9659,
      "impliedValue": 3904306,
      "implied_value_usd": 3904306,
      "launchOdds": 0.37,
      "listedAt": 1742428800,
      "mainChain": "Qubic",
      "maturity": 0.82064,
      "name": "Qearn",
      "rank": 189,
      "slug": "qearn",
      "tvl": 10991952,
      "watchlist": false
    },
    {
      "ageDays": 855,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Starknet"
      ],
      "expectedValue": 2730765,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Starknet",
        "steps": [
          "Get Starknet gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Starknet gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4462837,
      "growth": 0.95813,
      "impliedValue": 3901093,
      "implied_value_usd": 3901093,
      "launchOdds": 0.7,
      "listedAt": 1720742400,
      "mainChain": "Starknet",
      "maturity": 0.9123300000000001,
      "name": "Vesu",
      "rank": 190,
      "slug": "vesu",
      "tvl": 8910633,
      "watchlist": false
    },
    {
      "ageDays": 270,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Binance"
      ],
      "expectedValue": 1586078,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5537074,
      "growth": 1.00003,
      "impliedValue": 3868483,
      "implied_value_usd": 3868483,
      "launchOdds": 0.41,
      "listedAt": 1771286400,
      "mainChain": "Binance",
      "maturity": 0.69863,
      "name": "Paimon",
      "rank": 191,
      "slug": "paimon",
      "tvl": 14099539,
      "watchlist": false
    },
    {
      "ageDays": 150,
      "breadth": 1,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1035360,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 6038017,
      "growth": 0.9699,
      "impliedValue": 3834665,
      "implied_value_usd": 3834665,
      "launchOdds": 0.27,
      "listedAt": 1781654400,
      "mainChain": "Solana",
      "maturity": 0.65479,
      "name": "Exponent Strategy Vaults",
      "rank": 192,
      "slug": "exponent-strategy-vaults",
      "tvl": 16952539,
      "watchlist": false
    },
    {
      "ageDays": 191,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1585463,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4025797,
      "growth": 1.4,
      "impliedValue": 3774911,
      "implied_value_usd": 3774911,
      "launchOdds": 0.42,
      "listedAt": 1778112000,
      "mainChain": "Ethereum",
      "maturity": 0.66977,
      "name": "Monolith Market",
      "rank": 193,
      "slug": "monolith-market",
      "tvl": 7156099,
      "watchlist": false
    },
    {
      "ageDays": 369,
      "breadth": 1.02,
      "category": "Basis Trading",
      "chains": [
        "Binance",
        "Ethereum"
      ],
      "expectedValue": 1994090,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Enter the basis position the protocol runs and hold it through a funding cycle",
          "Add or trim the position once, so the account shows ongoing use",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Enter the basis position the protocol runs and hold it through a funding cycle",
        "Add or trim the position once, so the account shows ongoing use",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5019658,
      "growth": 1.00007,
      "impliedValue": 3762434,
      "implied_value_usd": 3762434,
      "launchOdds": 0.53,
      "listedAt": 1762732800,
      "mainChain": "Binance",
      "maturity": 0.7347899999999999,
      "name": "BounceBit Prime",
      "rank": 194,
      "slug": "bouncebit-prime",
      "tvl": 11443356,
      "watchlist": false
    },
    {
      "ageDays": 142,
      "breadth": 1.02,
      "category": "Onchain Capital Allocator",
      "chains": [
        "Arbitrum",
        "Robinhood Chain"
      ],
      "expectedValue": 1012678,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Allocate into a vault and keep the allocation through a full epoch",
          "Top up or rebalance once, so the position shows active management",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Allocate into a vault and keep the allocation through a full epoch",
        "Top up or rebalance once, so the position shows active management",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5493314,
      "growth": 1.0268599999999999,
      "impliedValue": 3750657,
      "implied_value_usd": 3750657,
      "launchOdds": 0.27,
      "listedAt": 1782345600,
      "mainChain": "Arbitrum",
      "maturity": 0.65187,
      "name": "T3tris Finance",
      "rank": 195,
      "slug": "t3tris-finance",
      "tvl": 13863510,
      "watchlist": false
    },
    {
      "ageDays": 593,
      "breadth": 1.04,
      "category": "Privacy",
      "chains": [
        "Ethereum",
        "Arbitrum",
        "Optimism"
      ],
      "expectedValue": 1456792,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4369246,
      "growth": 0.9814700000000001,
      "impliedValue": 3641980,
      "implied_value_usd": 3641980,
      "launchOdds": 0.4,
      "listedAt": 1743379200,
      "mainChain": "Ethereum",
      "maturity": 0.81662,
      "name": "Privacy Pools V1",
      "rank": 196,
      "slug": "privacy-pools-v1",
      "tvl": 8517742,
      "watchlist": false
    },
    {
      "ageDays": 935,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "X Layer"
      ],
      "expectedValue": 2416387,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "X Layer",
        "steps": [
          "Get X Layer gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get X Layer gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3930915,
      "growth": 0.9744400000000001,
      "impliedValue": 3606548,
      "implied_value_usd": 3606548,
      "launchOdds": 0.67,
      "listedAt": 1713830400,
      "mainChain": "X Layer",
      "maturity": 0.94155,
      "name": "PotatoSwap V2",
      "rank": 197,
      "slug": "potatoswap-v2",
      "tvl": 6802013,
      "watchlist": false
    },
    {
      "ageDays": 745,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Morph"
      ],
      "expectedValue": 2412522,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Morph",
        "steps": [
          "Get Morph gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Morph gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4222354,
      "growth": 0.97781,
      "impliedValue": 3600780,
      "implied_value_usd": 3600780,
      "launchOdds": 0.67,
      "listedAt": 1730246400,
      "mainChain": "Morph",
      "maturity": 0.87215,
      "name": "BulbaSwap V3",
      "rank": 198,
      "slug": "bulbaswap-v3",
      "tvl": 7919991,
      "watchlist": false
    },
    {
      "ageDays": 936,
      "breadth": 1.06,
      "category": "CDP",
      "chains": [
        "Bifrost Network",
        "Bitcoin",
        "Base",
        "CORE"
      ],
      "expectedValue": 2062360,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bifrost Network",
        "steps": [
          "Get Bifrost Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bifrost Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3717416,
      "growth": 0.95802,
      "impliedValue": 3555792,
      "implied_value_usd": 3555792,
      "launchOdds": 0.58,
      "listedAt": 1713744000,
      "mainChain": "Bifrost Network",
      "maturity": 0.94192,
      "name": "BTCFi CDP",
      "rank": 199,
      "slug": "btcfi-cdp",
      "tvl": 6039993,
      "watchlist": false
    },
    {
      "ageDays": 332,
      "breadth": 1.06,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Base",
        "Flow",
        "Plasma"
      ],
      "expectedValue": 1489163,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4831204,
      "growth": 0.9599099999999999,
      "impliedValue": 3545625,
      "implied_value_usd": 3545625,
      "launchOdds": 0.42,
      "listedAt": 1765929600,
      "mainChain": "Ethereum",
      "maturity": 0.7212799999999999,
      "name": "TAU Labs",
      "rank": 200,
      "slug": "tau-labs",
      "tvl": 10548591,
      "watchlist": false
    },
    {
      "ageDays": 717,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Starknet"
      ],
      "expectedValue": 1090182,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Starknet",
        "steps": [
          "Get Starknet gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Starknet gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4284702,
      "growth": 0.95225,
      "impliedValue": 3516716,
      "implied_value_usd": 3516716,
      "launchOdds": 0.31,
      "listedAt": 1732665600,
      "mainChain": "Starknet",
      "maturity": 0.8619199999999999,
      "name": "Endur",
      "rank": 201,
      "slug": "endur",
      "tvl": 8170889,
      "watchlist": false
    },
    {
      "ageDays": 273,
      "breadth": 1.04,
      "category": "Liquidity Manager",
      "chains": [
        "Robinhood Chain",
        "Base",
        "Arbitrum"
      ],
      "expectedValue": 1468978,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Robinhood Chain",
        "steps": [
          "Get Robinhood Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Robinhood Chain gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4859788,
      "growth": 0.98898,
      "impliedValue": 3497567,
      "implied_value_usd": 3497567,
      "launchOdds": 0.42,
      "listedAt": 1771027200,
      "mainChain": "Robinhood Chain",
      "maturity": 0.69973,
      "name": "Snuggle",
      "rank": 202,
      "slug": "snuggle",
      "tvl": 10681820,
      "watchlist": false
    },
    {
      "ageDays": 122,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Solana"
      ],
      "expectedValue": 1039784,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5410839,
      "growth": 0.99378,
      "impliedValue": 3465948,
      "implied_value_usd": 3465948,
      "launchOdds": 0.3,
      "listedAt": 1784073600,
      "mainChain": "Solana",
      "maturity": 0.6445700000000001,
      "name": "Exponent Risk Tranching",
      "rank": 203,
      "slug": "exponent-risk-tranching",
      "tvl": 13424399,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Kava"
      ],
      "expectedValue": 1265466,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Kava",
        "steps": [
          "Get Kava gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Kava gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4820117,
      "growth": 0.9675900000000001,
      "impliedValue": 3420178,
      "implied_value_usd": 3420178,
      "launchOdds": 0.37,
      "listedAt": null,
      "mainChain": "Kava",
      "maturity": 0.73333,
      "name": "Kava Mint",
      "rank": 204,
      "slug": "kava-mint",
      "tvl": 10497149,
      "watchlist": false
    },
    {
      "ageDays": 87,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "expectedValue": 649011,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5630944,
      "growth": 0.9601799999999999,
      "impliedValue": 3415848,
      "implied_value_usd": 3415848,
      "launchOdds": 0.19,
      "listedAt": 1787097600,
      "mainChain": "Base",
      "maturity": 0.63178,
      "name": "Syntetika",
      "rank": 205,
      "slug": "syntetika",
      "tvl": 14612979,
      "watchlist": false
    },
    {
      "ageDays": 319,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Klaytn"
      ],
      "expectedValue": 1397923,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Klaytn",
        "steps": [
          "Get Klaytn gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Klaytn gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4659066,
      "growth": 1.02133,
      "impliedValue": 3409568,
      "implied_value_usd": 3409568,
      "launchOdds": 0.41,
      "listedAt": 1767052800,
      "mainChain": "Klaytn",
      "maturity": 0.71653,
      "name": "SuperEarn",
      "rank": 206,
      "slug": "superearn",
      "tvl": 9764948,
      "watchlist": false
    },
    {
      "ageDays": 502,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "expectedValue": 2002166,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4455157,
      "growth": 0.97233,
      "impliedValue": 3393502,
      "implied_value_usd": 3393502,
      "launchOdds": 0.59,
      "listedAt": 1751241600,
      "mainChain": "Solana",
      "maturity": 0.78338,
      "name": "Byreal",
      "rank": 207,
      "slug": "byreal",
      "tvl": 8878040,
      "watchlist": false
    },
    {
      "ageDays": 543,
      "breadth": 1.06,
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Ethereum",
        "Arbitrum",
        "Sonic"
      ],
      "expectedValue": 881686,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4176816,
      "growth": 0.95938,
      "impliedValue": 3391099,
      "implied_value_usd": 3391099,
      "launchOdds": 0.26,
      "listedAt": 1747699200,
      "mainChain": "Base",
      "maturity": 0.79836,
      "name": "Block Analitica",
      "rank": 208,
      "slug": "block-analitica",
      "tvl": 7739360,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Indexes",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1318618,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4735826,
      "growth": 0.94921,
      "impliedValue": 3296544,
      "implied_value_usd": 3296544,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Ethereum",
      "maturity": 0.73333,
      "name": "Set Protocol",
      "rank": 209,
      "slug": "set-protocol",
      "tvl": 10110428,
      "watchlist": false
    },
    {
      "ageDays": 388,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Berachain"
      ],
      "expectedValue": 1598917,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Berachain",
        "steps": [
          "Get Berachain gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Berachain gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4488232,
      "growth": 0.9801799999999999,
      "impliedValue": 3263096,
      "implied_value_usd": 3263096,
      "launchOdds": 0.49,
      "listedAt": 1761091200,
      "mainChain": "Berachain",
      "maturity": 0.74174,
      "name": "BEND",
      "rank": 210,
      "slug": "bend",
      "tvl": 9018862,
      "watchlist": false
    },
    {
      "ageDays": 183,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Strato"
      ],
      "expectedValue": 1364355,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Strato",
        "steps": [
          "Get Strato gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Strato gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 5259464,
      "growth": 0.9262100000000001,
      "impliedValue": 3248464,
      "implied_value_usd": 3248464,
      "launchOdds": 0.42,
      "listedAt": 1778803200,
      "mainChain": "Strato",
      "maturity": 0.66685,
      "name": "STRATO CDP",
      "rank": 211,
      "slug": "strato-cdp",
      "tvl": 12637917,
      "watchlist": false
    },
    {
      "ageDays": 516,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Bitcoin"
      ],
      "expectedValue": 1231940,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4293292,
      "growth": 0.9576699999999999,
      "impliedValue": 3241948,
      "implied_value_usd": 3241948,
      "launchOdds": 0.38,
      "listedAt": 1750032000,
      "mainChain": "Bitcoin",
      "maturity": 0.78849,
      "name": "tzBTC",
      "rank": 212,
      "slug": "tzbtc",
      "tvl": 8205783,
      "watchlist": false
    },
    {
      "ageDays": 917,
      "breadth": 1,
      "category": "Bridge",
      "chains": [
        "Endurance"
      ],
      "expectedValue": 1635627,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Endurance",
        "steps": [
          "Get Endurance gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Endurance gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3652193,
      "growth": 0.9392,
      "impliedValue": 3207111,
      "implied_value_usd": 3207111,
      "launchOdds": 0.51,
      "listedAt": 1715385600,
      "mainChain": "Endurance",
      "maturity": 0.93498,
      "name": "Endurance Bridge",
      "rank": 213,
      "slug": "endurance-bridge",
      "tvl": 5816749,
      "watchlist": false
    },
    {
      "ageDays": 509,
      "breadth": 1.06,
      "category": "Yield",
      "chains": [
        "Polygon",
        "Ethereum",
        "Binance",
        "HeLa"
      ],
      "expectedValue": 1110460,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.14,
        "mainChain": "Polygon",
        "steps": [
          "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Polygon gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3808309,
      "growth": 1.00002,
      "impliedValue": 3172743,
      "implied_value_usd": 3172743,
      "launchOdds": 0.35,
      "listedAt": 1750636800,
      "mainChain": "Polygon",
      "maturity": 0.7859400000000001,
      "name": "StableHodl",
      "rank": 214,
      "slug": "stablehodl",
      "tvl": 6358544,
      "watchlist": false
    },
    {
      "ageDays": null,
      "breadth": 1,
      "category": "Chain",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 1254981,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4572693,
      "growth": 0.93563,
      "impliedValue": 3137452,
      "implied_value_usd": 3137452,
      "launchOdds": 0.4,
      "listedAt": null,
      "mainChain": "Ethereum",
      "maturity": 0.73333,
      "name": "Abstract",
      "rank": 215,
      "slug": "abstract",
      "tvl": 9383801,
      "watchlist": false
    },
    {
      "ageDays": 557,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "TON"
      ],
      "expectedValue": 972363,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "TON",
        "steps": [
          "Get TON gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get TON gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3910842,
      "growth": 0.99822,
      "impliedValue": 3136656,
      "implied_value_usd": 3136656,
      "launchOdds": 0.31,
      "listedAt": 1746489600,
      "mainChain": "TON",
      "maturity": 0.80347,
      "name": "KTON",
      "rank": 216,
      "slug": "kton",
      "tvl": 6728325,
      "watchlist": false
    },
    {
      "ageDays": 359,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "expectedValue": 652947,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4332259,
      "growth": 0.98162,
      "impliedValue": 3109273,
      "implied_value_usd": 3109273,
      "launchOdds": 0.21,
      "listedAt": 1763596800,
      "mainChain": "Arbitrum",
      "maturity": 0.73114,
      "name": "Antarctic",
      "rank": 217,
      "slug": "antarctic",
      "tvl": 8365056,
      "watchlist": false
    },
    {
      "ageDays": 77,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "expectedValue": 980770,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4954201,
      "growth": 0.98491,
      "impliedValue": 3064905,
      "implied_value_usd": 3064905,
      "launchOdds": 0.32,
      "listedAt": 1787961600,
      "mainChain": "Solana",
      "maturity": 0.62813,
      "name": "Tessera V",
      "rank": 218,
      "slug": "tessera-v",
      "tvl": 11128196,
      "watchlist": false
    },
    {
      "ageDays": 709,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Bifrost Network"
      ],
      "expectedValue": 948855,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bifrost Network",
        "steps": [
          "Get Bifrost Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bifrost Network gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3630564,
      "growth": 0.98146,
      "impliedValue": 3060823,
      "implied_value_usd": 3060823,
      "launchOdds": 0.31,
      "listedAt": 1733356800,
      "mainChain": "Bifrost Network",
      "maturity": 0.859,
      "name": "Biquid",
      "rank": 219,
      "slug": "biquid",
      "tvl": 5743699,
      "watchlist": false
    },
    {
      "ageDays": 72,
      "breadth": 1.04,
      "category": "Risk Curators",
      "chains": [
        "Monad",
        "Ethereum",
        "Fluent"
      ],
      "expectedValue": 581174,
      "farmPlan": {
        "capitalUsd": 100,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4852951,
      "growth": 0.96768,
      "impliedValue": 3058808,
      "implied_value_usd": 3058808,
      "launchOdds": 0.19,
      "listedAt": 1788393600,
      "mainChain": "Monad",
      "maturity": 0.6263,
      "name": "SharpByte Capital",
      "rank": 220,
      "slug": "sharpbyte-capital",
      "tvl": 10649873,
      "watchlist": false
    },
    {
      "ageDays": 178,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Fluent"
      ],
      "expectedValue": 1630932,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Fluent",
        "steps": [
          "Get Fluent gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Fluent gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4535729,
      "growth": 1.00129,
      "impliedValue": 3020245,
      "implied_value_usd": 3020245,
      "launchOdds": 0.54,
      "listedAt": 1779235200,
      "mainChain": "Fluent",
      "maturity": 0.66502,
      "name": "Vena Finance",
      "rank": 221,
      "slug": "vena-finance",
      "tvl": 9223143,
      "watchlist": false
    },
    {
      "ageDays": 528,
      "breadth": 1,
      "category": "Lending",
      "chains": [
        "Stacks"
      ],
      "expectedValue": 1435273,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Stacks",
        "steps": [
          "Get Stacks gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Supply an asset the protocol accepts as collateral and leave it supplied",
          "Borrow a small amount against it and repay it, so both sides of the book are used",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stacks gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Supply an asset the protocol accepts as collateral and leave it supplied",
        "Borrow a small amount against it and repay it, so both sides of the book are used",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3758723,
      "growth": 0.9828600000000001,
      "impliedValue": 2929129,
      "implied_value_usd": 2929129,
      "launchOdds": 0.49,
      "listedAt": 1748995200,
      "mainChain": "Stacks",
      "maturity": 0.79288,
      "name": "Granite",
      "rank": 222,
      "slug": "granite",
      "tvl": 6183687,
      "watchlist": false
    },
    {
      "ageDays": 262,
      "breadth": 1.04,
      "category": "RWA",
      "chains": [
        "Stellar",
        "ZIGChain",
        "Starknet"
      ],
      "expectedValue": 1196751,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4034261,
      "growth": 0.99999,
      "impliedValue": 2918904,
      "implied_value_usd": 2918904,
      "launchOdds": 0.41,
      "listedAt": 1771977600,
      "mainChain": "Stellar",
      "maturity": 0.69571,
      "name": "Defa By InvoiceMate",
      "rank": 223,
      "slug": "defa-by-invoicemate",
      "tvl": 7188149,
      "watchlist": false
    },
    {
      "ageDays": 374,
      "breadth": 1.02,
      "category": "Derivatives",
      "chains": [
        "Binance",
        "Solana"
      ],
      "expectedValue": 1165466,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3893458,
      "growth": 0.996,
      "impliedValue": 2913664,
      "implied_value_usd": 2913664,
      "launchOdds": 0.4,
      "listedAt": 1762300800,
      "mainChain": "Binance",
      "maturity": 0.73662,
      "name": "TurboFlow Perps",
      "rank": 224,
      "slug": "turboflow-perps",
      "tvl": 6664850,
      "watchlist": false
    },
    {
      "ageDays": 464,
      "breadth": 1,
      "category": "Interest Rate Derivatives",
      "chains": [
        "Arbitrum"
      ],
      "expectedValue": 1162587,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Arbitrum",
        "steps": [
          "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Arbitrum gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3940703,
      "growth": 0.95848,
      "impliedValue": 2906468,
      "implied_value_usd": 2906468,
      "launchOdds": 0.4,
      "listedAt": 1754524800,
      "mainChain": "Arbitrum",
      "maturity": 0.7695,
      "name": "Boros",
      "rank": 225,
      "slug": "boros",
      "tvl": 6838100,
      "watchlist": false
    },
    {
      "ageDays": 315,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Mantle"
      ],
      "expectedValue": 1535659,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.21,
        "mainChain": "Mantle",
        "steps": [
          "Get Mantle gas (0.21 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Mantle gas (0.21 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4018581,
      "growth": 1.00832,
      "impliedValue": 2897471,
      "implied_value_usd": 2897471,
      "launchOdds": 0.53,
      "listedAt": 1767398400,
      "mainChain": "Mantle",
      "maturity": 0.7150700000000001,
      "name": "Fluxion Network",
      "rank": 226,
      "slug": "fluxion-network",
      "tvl": 7128833,
      "watchlist": false
    },
    {
      "ageDays": 285,
      "breadth": 1.02,
      "category": "Bridge",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "expectedValue": 1195638,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Bridge a small amount through the protocol's own route to another chain",
          "Bridge back or onward once, so the position is a round trip, not a single hop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Bridge a small amount through the protocol's own route to another chain",
        "Bridge back or onward once, so the position is a round trip, not a single hop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4137470,
      "growth": 0.95802,
      "impliedValue": 2846757,
      "implied_value_usd": 2846757,
      "launchOdds": 0.42,
      "listedAt": 1769990400,
      "mainChain": "Bitcoin",
      "maturity": 0.70411,
      "name": "Citrea Bridge",
      "rank": 227,
      "slug": "citrea-bridge",
      "tvl": 7585063,
      "watchlist": false
    },
    {
      "ageDays": 407,
      "breadth": 1.08,
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Unichain",
        "Ethereum",
        "Linea",
        "Monad"
      ],
      "expectedValue": 738832,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3646760,
      "growth": 0.9637100000000001,
      "impliedValue": 2841661,
      "implied_value_usd": 2841661,
      "launchOdds": 0.26,
      "listedAt": 1759449600,
      "mainChain": "Base",
      "maturity": 0.7486799999999999,
      "name": "alphagrowth",
      "rank": 228,
      "slug": "alphagrowth",
      "tvl": 5798353,
      "watchlist": false
    },
    {
      "ageDays": 269,
      "breadth": 1.06,
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Avalanche",
        "Base",
        "Arbitrum"
      ],
      "expectedValue": 1153243,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3830111,
      "growth": 0.9922000000000001,
      "impliedValue": 2812787,
      "implied_value_usd": 2812787,
      "launchOdds": 0.41,
      "listedAt": 1771372800,
      "mainChain": "Ethereum",
      "maturity": 0.69826,
      "name": "Royco V2",
      "rank": 229,
      "slug": "royco-v2",
      "tvl": 6436246,
      "watchlist": false
    },
    {
      "ageDays": 703,
      "breadth": 1.06,
      "category": "Yield Aggregator",
      "chains": [
        "Plume Mainnet",
        "Ethereum",
        "Arbitrum",
        "Swellchain"
      ],
      "expectedValue": 949168,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Plume Mainnet",
        "steps": [
          "Get Plume Mainnet gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Plume Mainnet gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3403788,
      "growth": 0.90306,
      "impliedValue": 2791670,
      "implied_value_usd": 2791670,
      "launchOdds": 0.34,
      "listedAt": 1733875200,
      "mainChain": "Plume Mainnet",
      "maturity": 0.8568,
      "name": "Nucleus",
      "rank": 230,
      "slug": "nucleus",
      "tvl": 5007171,
      "watchlist": false
    },
    {
      "ageDays": 180,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Stellar"
      ],
      "expectedValue": 1440064,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Stellar",
        "steps": [
          "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Stellar gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4155752,
      "growth": 0.98207,
      "impliedValue": 2717102,
      "implied_value_usd": 2717102,
      "launchOdds": 0.53,
      "listedAt": 1779062400,
      "mainChain": "Stellar",
      "maturity": 0.66575,
      "name": "Stellar AMM",
      "rank": 231,
      "slug": "stellar-amm",
      "tvl": 7656553,
      "watchlist": false
    },
    {
      "ageDays": 159,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Solana"
      ],
      "expectedValue": 812661,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4108689,
      "growth": 1.00186,
      "impliedValue": 2708871,
      "implied_value_usd": 2708871,
      "launchOdds": 0.3,
      "listedAt": 1780876800,
      "mainChain": "Solana",
      "maturity": 0.65808,
      "name": "BULK",
      "rank": 232,
      "slug": "bulk",
      "tvl": 7473241,
      "watchlist": false
    },
    {
      "ageDays": 354,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "Monad"
      ],
      "expectedValue": 1137021,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Monad",
        "steps": [
          "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Monad gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3669605,
      "growth": 1.0115399999999999,
      "impliedValue": 2707193,
      "implied_value_usd": 2707193,
      "launchOdds": 0.42,
      "listedAt": 1764028800,
      "mainChain": "Monad",
      "maturity": 0.7293200000000001,
      "name": "ShMonad",
      "rank": 233,
      "slug": "shmonad",
      "tvl": 5875911,
      "watchlist": false
    },
    {
      "ageDays": 71,
      "breadth": 1.02,
      "category": "Risk Curators",
      "chains": [
        "Base",
        "Binance"
      ],
      "expectedValue": 513761,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4288019,
      "growth": 0.9876900000000001,
      "impliedValue": 2704004,
      "implied_value_usd": 2704004,
      "launchOdds": 0.19,
      "listedAt": 1788480000,
      "mainChain": "Base",
      "maturity": 0.62594,
      "name": "Pangolins",
      "rank": 234,
      "slug": "pangolins",
      "tvl": 8184353,
      "watchlist": false
    },
    {
      "ageDays": 85,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "RISE"
      ],
      "expectedValue": 857681,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "RISE",
        "steps": [
          "Get RISE gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get RISE gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4248291,
      "growth": 0.99976,
      "impliedValue": 2680254,
      "implied_value_usd": 2680254,
      "launchOdds": 0.32,
      "listedAt": 1787270400,
      "mainChain": "RISE",
      "maturity": 0.63105,
      "name": "Icarus CL",
      "rank": 235,
      "slug": "icarus-cl",
      "tvl": 8023861,
      "watchlist": false
    },
    {
      "ageDays": 366,
      "breadth": 1,
      "category": "Liquid Staking",
      "chains": [
        "ZIGChain"
      ],
      "expectedValue": 815815,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "ZIGChain",
        "steps": [
          "Get ZIGChain gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Stake through the protocol's own staking flow and hold the receipt token",
          "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get ZIGChain gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Stake through the protocol's own staking flow and hold the receipt token",
        "Use the receipt token once elsewhere (lend it or LP it) to show the full loop",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3765799,
      "growth": 0.95248,
      "impliedValue": 2631662,
      "implied_value_usd": 2631662,
      "launchOdds": 0.31,
      "listedAt": 1762992000,
      "mainChain": "ZIGChain",
      "maturity": 0.7337,
      "name": "Valdora Finance",
      "rank": 236,
      "slug": "valdora-finance",
      "tvl": 6208480,
      "watchlist": false
    },
    {
      "ageDays": 108,
      "breadth": 1.02,
      "category": "Decentralized BTC",
      "chains": [
        "Bitcoin",
        "Ethereum"
      ],
      "expectedValue": 709725,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Bitcoin",
        "steps": [
          "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Bitcoin gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4187439,
      "growth": 0.9624299999999999,
      "impliedValue": 2628612,
      "implied_value_usd": 2628612,
      "launchOdds": 0.27,
      "listedAt": 1785283200,
      "mainChain": "Bitcoin",
      "maturity": 0.6394500000000001,
      "name": "SUBFROST",
      "rank": 237,
      "slug": "subfrost",
      "tvl": 7781298,
      "watchlist": false
    },
    {
      "ageDays": 193,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Base"
      ],
      "expectedValue": 1102106,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.35,
        "mainChain": "Base",
        "steps": [
          "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Base gas (0.35 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 4074284,
      "growth": 0.96056,
      "impliedValue": 2624063,
      "implied_value_usd": 2624063,
      "launchOdds": 0.42,
      "listedAt": 1777939200,
      "mainChain": "Base",
      "maturity": 0.6705,
      "name": "Anthias Labs",
      "rank": 238,
      "slug": "anthias-labs",
      "tvl": 7340723,
      "watchlist": false
    },
    {
      "ageDays": 233,
      "breadth": 1,
      "category": "Yield",
      "chains": [
        "Sui"
      ],
      "expectedValue": 1069589,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.14,
        "mainChain": "Sui",
        "steps": [
          "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Sui gas (0.14 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3834288,
      "growth": 0.9930800000000001,
      "impliedValue": 2608753,
      "implied_value_usd": 2608753,
      "launchOdds": 0.41,
      "listedAt": 1774483200,
      "mainChain": "Sui",
      "maturity": 0.68511,
      "name": "Aftermath afLP",
      "rank": 239,
      "slug": "aftermath-aflp",
      "tvl": 6451190,
      "watchlist": false
    },
    {
      "ageDays": 127,
      "breadth": 1,
      "category": "RWA",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 693965,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Hold a position in a tokenised asset the protocol issues and keep it",
          "Take part in a second issuance or redemption so the account is not one-and-done",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Hold a position in a tokenised asset the protocol issues and keep it",
        "Take part in a second issuance or redemption so the account is not one-and-done",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3984770,
      "growth": 0.99787,
      "impliedValue": 2570242,
      "implied_value_usd": 2570242,
      "launchOdds": 0.27,
      "listedAt": 1783641600,
      "mainChain": "Ethereum",
      "maturity": 0.64639,
      "name": "Vault Street",
      "rank": 240,
      "slug": "vault-street",
      "tvl": 7001824,
      "watchlist": false
    },
    {
      "ageDays": 201,
      "breadth": 1.04,
      "category": "Yield Aggregator",
      "chains": [
        "Ethereum",
        "Sonic",
        "Binance"
      ],
      "expectedValue": 1056791,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3615859,
      "growth": 0.9935900000000001,
      "impliedValue": 2516168,
      "implied_value_usd": 2516168,
      "launchOdds": 0.42,
      "listedAt": 1777248000,
      "mainChain": "Ethereum",
      "maturity": 0.6734199999999999,
      "name": "Flying Tulip ftUSD",
      "rank": 241,
      "slug": "flying-tulip-ftusd",
      "tvl": 5694315,
      "watchlist": false
    },
    {
      "ageDays": 75,
      "breadth": 1,
      "category": "Derivatives",
      "chains": [
        "Binance"
      ],
      "expectedValue": 746801,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.7,
        "mainChain": "Binance",
        "steps": [
          "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
          "Open a small perpetual or options position and close it after a few days",
          "Trade a second time in a different market so the activity is not a single tick",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Binance gas (0.7 USD for about seven transactions) and the asset you will deposit",
        "Open a small perpetual or options position and close it after a few days",
        "Trade a second time in a different market so the activity is not a single tick",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3967581,
      "growth": 1.00004,
      "impliedValue": 2489337,
      "implied_value_usd": 2489337,
      "launchOdds": 0.3,
      "listedAt": 1788134400,
      "mainChain": "Binance",
      "maturity": 0.6274,
      "name": "HertzFlow",
      "rank": 242,
      "slug": "hertzflow",
      "tvl": 6937718,
      "watchlist": false
    },
    {
      "ageDays": 18,
      "breadth": 1.02,
      "category": "Yield",
      "chains": [
        "Ethereum",
        "Solana"
      ],
      "expectedValue": 730348,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a vault and leave the position open across weekly epochs",
          "Claim or compound the yield at least once so the position is not idle",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a vault and leave the position open across weekly epochs",
        "Claim or compound the yield at least once so the position is not idle",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3662368,
      "growth": 1.0743900000000002,
      "impliedValue": 2434495,
      "implied_value_usd": 2434495,
      "launchOdds": 0.3,
      "listedAt": 1793059200,
      "mainChain": "Ethereum",
      "maturity": 0.60658,
      "name": "Mezzanine",
      "rank": 243,
      "slug": "mezzanine",
      "tvl": 5851280,
      "watchlist": false
    },
    {
      "ageDays": 95,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Canton"
      ],
      "expectedValue": 753580,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Canton",
        "steps": [
          "Get Canton gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Canton gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3790907,
      "growth": 0.97874,
      "impliedValue": 2354936,
      "implied_value_usd": 2354936,
      "launchOdds": 0.32,
      "listedAt": 1786406400,
      "mainChain": "Canton",
      "maturity": 0.6347,
      "name": "Temple",
      "rank": 244,
      "slug": "temple",
      "tvl": 6296885,
      "watchlist": false
    },
    {
      "ageDays": 45,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Solana"
      ],
      "expectedValue": 440166,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3812673,
      "growth": 0.9857,
      "impliedValue": 2316664,
      "implied_value_usd": 2316664,
      "launchOdds": 0.19,
      "listedAt": 1790726400,
      "mainChain": "Solana",
      "maturity": 0.6164400000000001,
      "name": "Loopscale Curation",
      "rank": 245,
      "slug": "loopscale-curation",
      "tvl": 6374060,
      "watchlist": false
    },
    {
      "ageDays": 2,
      "breadth": 1,
      "category": "CDP",
      "chains": [
        "Ethereum"
      ],
      "expectedValue": 607723,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Open a collateralised position and mint a small amount against it",
          "Repay part of the debt and top up collateral once, so the vault is managed",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Open a collateralised position and mint a small amount against it",
        "Repay part of the debt and top up collateral once, so the vault is managed",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3746813,
      "growth": 1,
      "impliedValue": 2250825,
      "implied_value_usd": 2250825,
      "launchOdds": 0.27,
      "listedAt": 1794441600,
      "mainChain": "Ethereum",
      "maturity": 0.60073,
      "name": "Swan DAO",
      "rank": 246,
      "slug": "swan-dao",
      "tvl": 6142072,
      "watchlist": false
    },
    {
      "ageDays": 65,
      "breadth": 1.02,
      "category": "Risk Curators",
      "chains": [
        "Ethereum",
        "Arbitrum"
      ],
      "expectedValue": 422834,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 24.5,
        "mainChain": "Ethereum",
        "steps": [
          "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Ethereum gas (24.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3652161,
      "growth": 0.95777,
      "impliedValue": 2225444,
      "implied_value_usd": 2225444,
      "launchOdds": 0.19,
      "listedAt": 1788998400,
      "mainChain": "Ethereum",
      "maturity": 0.62374,
      "name": "DAMM Capital",
      "rank": 247,
      "slug": "damm-capital",
      "tvl": 5816640,
      "watchlist": false
    },
    {
      "ageDays": 75,
      "breadth": 1,
      "category": "Dexs",
      "chains": [
        "Solana"
      ],
      "expectedValue": 691173,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 0.07,
        "mainChain": "Solana",
        "steps": [
          "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
          "Use the protocol's core function once with a real position and keep it open",
          "Use a second feature of the protocol so the account is not a single action",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Solana gas (0.07 USD for about seven transactions) and the asset you will deposit",
        "Use the protocol's core function once with a real position and keep it open",
        "Use a second feature of the protocol so the account is not a single action",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3473251,
      "growth": 0.99119,
      "impliedValue": 2159915,
      "implied_value_usd": 2159915,
      "launchOdds": 0.32,
      "listedAt": 1788134400,
      "mainChain": "Solana",
      "maturity": 0.6274,
      "name": "GoonFi",
      "rank": 248,
      "slug": "goonfi",
      "tvl": 5227088,
      "watchlist": false
    },
    {
      "ageDays": 67,
      "breadth": 1,
      "category": "Risk Curators",
      "chains": [
        "Flare"
      ],
      "expectedValue": 378299,
      "farmPlan": {
        "capitalUsd": 50,
        "estCostUsd": 3.5,
        "mainChain": "Flare",
        "steps": [
          "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
          "Deposit into a curated vault and keep the allocation through a full epoch",
          "Rebalance or top up once, so the position shows active curation",
          "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
          "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
          "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
          "Before any claim window, check the official site and the official account — never sign a blind approval"
        ],
        "timeHours": 4
      },
      "farm_steps": [
        "Get Flare gas (3.5 USD for about seven transactions) and the asset you will deposit",
        "Deposit into a curated vault and keep the allocation through a full epoch",
        "Rebalance or top up once, so the position shows active curation",
        "Hold the position for at least two weekly epochs — airdrops reward duration, not a single day",
        "Do one real action a week (top up, claim, rebalance) and keep a note of each transaction hash",
        "Watch the protocol's own announcements for a points or season programme and opt in if one opens",
        "Before any claim window, check the official site and the official account — never sign a blind approval"
      ],
      "fittedValue": 3443484,
      "growth": 0.92591,
      "impliedValue": 1991047,
      "implied_value_usd": 1991047,
      "launchOdds": 0.19,
      "listedAt": 1788825600,
      "mainChain": "Flare",
      "maturity": 0.6244700000000001,
      "name": "Monarq",
      "rank": 249,
      "slug": "monarq",
      "tvl": 5132234,
      "watchlist": false
    }
  ],
  "schema": "token-radar-board/1",
  "snapshotProtocols": 758,
  "title": "Token Launch Radar",
  "totals": {
    "rows": 249,
    "totalExpected": 878806096,
    "totalImplied": 2161981698,
    "watchlist": 40
  }
}
;
