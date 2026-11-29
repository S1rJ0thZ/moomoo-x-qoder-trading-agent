# Risk Report — Read-Only Smoke Test #2
Account 5830011 ("Moomoo x Qoder AI Paper Trading Agent Challenge"), market_id 100, USD
Date: 2026-11-26 (Thanksgiving — US market CLOSED)
Mode: **READ-ONLY**. Zero order tools called (no place / modify / cancel, no dry-run order params).

## 1) Account state read — PASS
- Tool: `sim_trade_cash_info` (acc_id 5830011) → `ret_code: 0, ret_msg: success`
  - raw: `balance="100000"`, `total_asset="100000"`, `mv="0"`, `hold="0"`, `long_mv="0"`, `short_mv="0"`, `max_power_long="200000"`, `realized_profit=null`, `unrealized_profit=null`
- Tool: `sim_trade_position_list` (acc_id 5830011, market 100) → `ret_code: 0, ret_msg: success`
  - raw: `{"positions":[]}` — genuinely flat, zero holdings
- Account list confirmed 5830011 → `account_title: "Moomoo x Qoder AI Paper Trading Agent Challenge"`, `market_id: 100`, `account_type: 2`
- Equity = $100,000.00, Cash = $100,000.00, Positions = 0. Baseline for drawdown breaker: $100,000.

## 2) smoke_portfolio.json — PASS
Written to `/data/workspace/smoke_portfolio.json` from REAL step-1 numbers (no fabrication):
`equity_usd=100000.0`, `cash_usd=100000.0`, `positions=[]`, `orders_today=0`, `premium_paid_usd={}`,
plus a `provenance` block carrying the raw cash_info JSON, raw positions JSON, acc_id/market_id, and read timestamp.
`equity_usd` ← `total_asset`, `cash_usd` ← `balance`. No nulls were needed — both reads succeeded.

## 3) US.ANF quote — PASS
- Tool: `quote_stock_quote(["US.ANF"])` → `ret_code: 0`
  - `name: "Abercrombie & Fitch"`, `last_price: 173.78`, `prev_close_price: 168.10`, `open_price: 165.52`
  - `high_price: 174.7899`, `low_price: 164.5`, `volume: 1,315,685`, `turnover: 224,551,185.944`, `amplitude: 6.121`, `turnover_rate: 3.373`
  - `data_date: "2026-11-25"`, `sec_status: "NORMAL"`, `suspension: false`
  - extended: pre_market 165.99, after_market 168.91, overnight 168.13
- Bid/ask from `quote_order_book(US.ANF, num=3)` → `ret_code: 0` (stale last session, market closed)
  - NASDAQ: bid 173.60 x1 / ask 173.93 x11 (top of book); ARCA: bid 173.67 x100 / ask 173.94 x200

## 4) Deterministic gate — PASS (exit code 0)
Command (ANF last price 173.78 substituted):
```
python3 /data/workspace/risk_check.py --plan /data/workspace/approved_plan.json \
  --portfolio /data/workspace/smoke_portfolio.json \
  --order '{"symbol":"US.ANF","side":"BUY","qty":115,"price":173.78,"kind":"stock"}'
```
Full stdout (verbatim) + exit code:
```
PASS inputs: qty=115.0 price=173.78 kind=stock
PASS side_valid: side=BUY
PASS price_floor: price=173.78 >= $1
PASS approved_stock: US.ANF in slots/backups/ladder
PASS stock_cap_40: post-trade 19984.70 <= 40% x 100000.00 = 40000.00
PASS cash_no_margin: cash 100000.00 >= cost 19984.70
PASS position_count: 0 + 1 <= 100
PASS orders_per_day: 0 + 1 <= 200
PASS drawdown_breaker: equity 100000.00 >= 90% x 100000.00 = 90000.00
INFO holdings: 0 stock positions now (plan 5, min 3 at close)
RESULT: PASS
EXIT_CODE=0
```
No stderr output. `risk_check.py` and `approved_plan.json` were NOT edited.

## Math shown
- Plan context confirmed from `approved_plan.json`: 5 slots, `target_weight_per_slot: 0.2`, `equity_baseline_usd: 100000`, ANF = **slot 1, role CORE**, so 115 sh ≈ one equal-weight core slot.
- Notional: 115 x 173.78 = **$19,984.70**
- Stock cap: 19,984.70 / 100,000 = **19.98%** of equity ≤ 40% cap (≈ target 20% core weight, 5-stock equal weight)
- Cash: 100,000.00 − 19,984.70 → non-negative, no margin used
- Risk budget: max loss on a stock entry ~ full notional at a theoretical -100% (no stop set in this proposal); at a 1-3% budget the implied stop distance would be far tighter — flagged, not gated by script
- Drawdown breaker: equity 100,000.00 ≥ 90,000.00 floor (0% drawdown) → new entries ALLOWED
- Concentration: 1 position after fill, 0 now; post-settlement need ≥3 holdings of 5 → currently unmet (must fill ≥2 more slots)
- Options: none proposed; premium budget ($2k/name, $4k total) unused

## Notes / provenance
- All numbers above are raw Moomoo MCP returns; nothing estimated.
- Market closed (Thanksgiving 2026-11-26): quotes and book reflect last session 2026-11-25 close, so 173.78 is a stale/indicative last price, not a live executable one.
- **Zero broker order tools were invoked.** This PASS authorizes nothing; no order will be placed from this smoke test.
