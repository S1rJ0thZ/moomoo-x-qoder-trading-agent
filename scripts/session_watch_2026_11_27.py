"""Timed wake-ups for the live Fri 27 Nov session (local execution fallback).

Emits one line per event so the desktop agent re-checks quotes/triggers.
Read-only: places no orders, calls no broker API.
"""
import time
from datetime import datetime, timezone

# ET = UTC-5 on 27 Nov 2026. Events as UTC epoch seconds.
def et(h, m):
    return int(datetime(2026, 11, 27, h + 5, m, tzinfo=timezone.utc).timestamp())

events = []
# poll every 10 min from 10:20 to 12:50 ET
t = et(10, 20)
while t <= et(12, 50):
    events.append((t, "POLL quotes/triggers"))
    t += 600
for h, m, label in [(10, 29, "CHECKPOINT 10:30 due"), (11, 29, "CHECKPOINT 11:30 due"),
                    (12, 14, "CHECKPOINT 12:15 due"), (12, 50, "CANCEL working orders before 13:00"),
                    (13, 6, "SETTLEMENT report due (13:05)")]:
    events.append((et(h, m), label))
events.sort()

for ts, label in events:
    delay = ts - time.time()
    if delay > 0:
        time.sleep(delay)
    print(f"{datetime.now(timezone.utc).strftime('%H:%MZ')} {label}", flush=True)
print("WATCH DONE", flush=True)