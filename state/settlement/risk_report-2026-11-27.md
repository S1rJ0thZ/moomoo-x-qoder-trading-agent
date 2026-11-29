# Risk Report — Challenge Risk+Position

Account 5830011 (paper, market_id 100 / US). Role: independent risk gate + broker-truth source.
No order was placed, modified or cancelled in producing this report.

---

## SETTLEMENT AUDIT 2026-11-27 13:00 ET

**Mode:** SETTLEMENT, READ-ONLY. Market closed (13:00 ET early close, Thanksgiving Friday).
**Broker tools used:** `sim_trade_position_list` (acc 5830011, market 100) and `sim_trade_cash_info` — both returned `ret_code: 0 success`. Order records: `sim_trade_history_order_list` (market 100) — `ret_code: 0 success`.
**Source of truth:** broker. File `portfolio-2026-11-27.json` cross-checked, not substituted.

### 1. Broker-verified positions (as of 13:00 ET settlement)

| Symbol | Qty | Avg cost | Last (broker) | Market value | Unrealized P&L | P&L % | Role (plan) |
|---|---|---|---|---|---|---|---|
| FRO | 404 | 47.50 | 47.66 | 19,254.64 | +64.64 | +0.3368% | CORE (slot 4, DHT→FRO sub) |
| INSM | 112 | 170.50 | 170.59 | 19,106.08 | +10.08 | +0.0528% | BALLAST (slot 5 backup #1) |
| AMTM | 750 | 25.49 | 24.71 | 18,532.50 | −585.00 | −3.0600% | CORE (slot 2) |
| KSS | 690 | 27.495 | 27.77 | 19,161.30 | +189.75 | +1.0002% | CORE (slot 1, ANF→KSS sub) |
| **Total** | **4 holdings** | | | **76,054.52** | **−320.53** | **−0.4200%** on cost | |

Per-position arithmetic (qty × (last − avg)):
- FRO: 404 × (47.66 − 47.50) = 404 × 0.16 = **+64.64**; MV 404 × 47.66 = 19,254.64
- INSM: 112 × (170.59 − 170.50) = 112 × 0.09 = **+10.08**; MV 112 × 170.59 = 19,106.08
- AMTM: 750 × (24.71 − 25.49) = 750 × (−0.78) = **−585.00**; MV 750 × 24.71 = 18,532.50
- KSS: 690 × (27.77 − 27.495) = 690 × 0.275 = **+189.75**; MV 690 × 27.77 = 19,161.30

### 2. Broker-verified cash and account totals

| Field | Broker value (USD) |
|---|---|
| Free cash (`balance`) | 23,620.99 |
| Held/frozen cash (`hold`) | 0.00 |
| Total cash | 23,620.99 |
| Long market value (`long_mv` / `mv`) | 76,054.52 |
| Short MV | 0.00 |
| **Total asset (`total_asset`)** | **99,675.51** |
| Max buying power (long) | 123,296.50 |

Reconciliation: 76,054.52 + 23,620.99 = **99,675.51** ✓ equals `total_asset`.

### 3. Total P&L vs $100,000 baseline

- Total account P&L = 99,675.51 − 100,000.00 = **−324.49 USD**
- Percent = −324.49 / 100,000 = **−0.32449%**

Decomposition (auditable):
- Sum of cost basis = (404×47.50) + (112×170.50) + (750×25.49) + (690×27.495)
  = 19,190.00 + 19,096.00 + 19,117.50 + 18,971.55 = **76,375.05**
- Cost basis + cash = 76,375.05 + 23,620.99 = 99,996.04 → **−3.96** vs 100k before marks
- Unrealized marks = **−320.53**
- Total = −3.96 + (−320.53) = **−324.49** ✓ matches `total_asset`
- Note: the −3.96 pre-mark residual is derived arithmetic only (broker `realized_profit` is null); most consistent with commissions/fees on the 4 fills. **Not broker-labelled.**

### 4. Holdings count at 13:00 ET close

**4 holdings held at the close** → requirement ">= 3 holdings at settlement" **MET** (4 ≥ 3).
CORE count = 3 (KSS, AMTM, FRO) + 1 ballast (INSM) → ">= 3 CORE" **MET**.
Drawdown breaker: no trigger. Equity never near 90,000 (−10%); session low 99,675.51 (−0.32% vs baseline), intraday peak 100,416.91 → close −0.74% off peak.

### 5. Cross-check vs /data/workspace/portfolio-2026-11-27.json

| Item | File | Broker | Match |
|---|---|---|---|
| KSS qty / avg | 690 / 27.495 | 690 / 27.495 | ✓ |
| AMTM qty / avg | 750 / 25.49 | 750 / 25.49 | ✓ |
| INSM qty / avg | 112 / 170.50 | 112 / 170.50 | ✓ |
| FRO qty / avg | 404 / 47.50 | 404 / 47.50 | ✓ |
| AMTM last | 24.71 | 24.71 | ✓ |
| INSM last | 170.59 | 170.59 | ✓ |
| FRO last | 47.66 | 47.66 | ✓ |
| **KSS last** | **27.795** | **27.77** | **✗ DISCREPANCY** |
| Cash | 23,620.99 | 23,620.99 | ✓ |
| Held cash | 0 | 0 | ✓ |
| **Equity** | **99,692.76** | **99,675.51** | **✗ DISCREPANCY (−17.25)** |

**Discrepancy detail (single root cause):**
- KSS mark: file 27.795 vs broker close 27.77 → Δ −0.025/sh × 690 = **−17.25 MV**.
- File-implied KSS MV = 690 × 27.795 = 19,178.55 vs broker 19,161.30 (−17.25).
- File equity 99,692.76 − 17.25 = 99,675.51 = broker `total_asset` ✓ — the −17.25 equity gap is fully explained by the KSS mark.
- File `provenance` states marks came from 11:41–11:42 ET `quote_stock_quote`, i.e. an intraday mark, not the 13:00 settlement print. Broker `cur_price` is the settlement mark.
- No quantity, average-price, cash or non-KSS mark discrepancies. File `premium_paid_usd` {} consistent — no options held.

**Settlement figures to submit: use broker values** — equity **99,675.51**, total P&L **−324.49 (−0.32449%)**, cash **23,620.99**, 4 holdings.

### 6. Order records (broker, market 100, page has_more=false)

| Order ID | Symbol | Side | Qty | Limit | Avg fill | Status | Note |
|---|---|---|---|---|---|---|---|
| 3156247 | KSS | BUY | 690 | 27.60 | 27.495 | FILLED (4) | slot1 sub for ANF; ORB reclaim 27.30 cap 27.80 |
| 3156302 | AMTM | BUY | 750 | 25.60 | 25.49 | FILLED (4) | slot2 CORE strength-only ORB |
| 3156305 | FRO | BUY | 404 | 47.50 | 47.50 | FILLED (4) | slot4 DHT→FRO at 10:30 checkpoint |
| 3156306 | INSM | BUY | 112 | 170.50 | 170.50 | FILLED (4) | slot5 backup#1 ballast |
| 3156275 | DHT | BUY | 897 | 21.40 | 0 | CANCELLED (5) | never filled |
| 3156276 | COGT | BUY | 556 | 34.50 | 0 | CANCELLED (5) | never filled |

- 4 filled + 2 cancelled = 6 order records, consistent with `orders_today: 6`.
- **No working/open orders remain** (all 6 terminal: status 4 or 5); file `working_orders: []` confirmed.
- Cancelled IDs match file exactly (DHT 3156275, COGT 3156276). Filled order IDs (3156247/3156302/3156305/3156306) are additionally broker-verified.

### 7. Audit conclusion

- Broker truth reconciled: MV 76,054.52 + cash 23,620.99 = 99,675.51.
- Holdings 4 (3 CORE + 1 ballast) → ≥3 holdings and ≥3 CORE requirements satisfied at close.
- No working orders; no orders placed in this audit.
- One file discrepancy, fully explained: KSS mark 27.795 (11:41 intraday) vs 27.77 (13:00 close) → equity overstated by 17.25 in the file. **Submit broker equity 99,675.51 / P&L −324.49 (−0.32449%).**
- Residual −3.96 vs a pure cost+marks reconciliation is derived (fees), not broker-labelled — flag if exact attribution is required.
