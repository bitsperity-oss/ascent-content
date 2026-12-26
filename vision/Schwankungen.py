"""Tägliche logarithmische Renditen, zusammengefasst je Kalenderjahr.
Aufruf aus dem Repo mit python3 vision/Schwankungen.py. Nur Standardbibliothek.
Öffentliche Tageskerzen von Bitstamp, keine Zugangsdaten erforderlich.
--daily schreibt die abgeleiteten Tagesrenditen in die Datei Tagesbewegungen.csv.
--film erzeugt die Tagesbewegungen für das Lichterbild in Film 11.
Für die Gegenprobe entfallen alle Vergleiche mit umsatzlosen Tagen.
Die Handelspause ist unter https://blog.bitstamp.net/post/relaunch-faq/ dokumentiert.
"""
import argparse
import csv
import datetime as dt
from decimal import Decimal, ROUND_HALF_UP
import json
import math
from pathlib import Path
import statistics
import time
from urllib.request import urlopen

API = "https://www.bitstamp.net/api/v2/ohlc/btcusd/"
cache = Path(__file__).resolve().parents[1] / ".look" / "bitstamp"
cache.mkdir(parents=True, exist_ok=True)
day = dt.timedelta(days=1)


def candles(year):
    start = dt.datetime(year, 1, 1, tzinfo=dt.timezone.utc) - day
    end = dt.datetime(year + 1, 1, 1, tzinfo=dt.timezone.utc)
    url = f"{API}?step=86400&limit={(end-start).days}&start={int(start.timestamp())}"
    file = cache / f"{year}.json"
    if not file.exists():
        with urlopen(url, timeout=30) as reply:
            result = json.load(reply)
        file.write_text(json.dumps(result))
        time.sleep(0.35)
    rows = json.loads(file.read_text())["data"]["ohlc"]
    values = {}
    for entry in rows:
        date = dt.datetime.fromtimestamp(int(entry["timestamp"]), dt.timezone.utc).date()
        if date in values or float(entry["close"]) <= 0 or float(entry["volume"]) < 0:
            raise ValueError(f"{date}: unerwarteter Wert")
        values[date] = (Decimal(entry["close"]), Decimal(entry["volume"]))
    if set(values) != {start.date() + i * day for i in range((end - start).days)}:
        raise ValueError(f"{year}: falscher Zeitraum")
    return values


def measurements(year):
    prices = candles(year)
    for date in sorted(prices):
        if date.year != year:
            continue
        close, volume = prices[date]
        last, prior_volume = prices[date-day]
        yield date, math.log(float(close) / float(last)), volume == 0, prior_volume == 0


def annual(moves):
    return statistics.stdev(moves) * math.sqrt(365) * 100


def lights():
    """One light for every day. Rank ordinary absolute changes, separately
    from the logarithmic changes used in the annual sea chart. Preserve
    values exactly on the 10% boundary before rounding for display.
    """
    exact, blocks = [], []
    for year in range(2012, 2026):
        prices = candles(year)
        points = []
        for date in sorted(prices):
            if date.year != year:
                continue
            close, last = prices[date][0], prices[date-day][0]
            change = abs(close - last)
            points.append(change / last * 10000)
            # Strictly more than 10 percent, including negative moves.
            exact.append(change * 10 > last)
        blocks.append(points)
    rounded = [[int(p.to_integral_value(rounding=ROUND_HALF_UP)) for p in row] for row in blocks]
    if [q > 1000 for row in rounded for q in row] != exact:
        raise ValueError("Ein Tag überschreitet die Schwelle durch Rundung")
    for start in (0, 7):
        values = [p for row in blocks[start:start + 7] for p in row]
        print(2012 + start, "Tage", len(values), "Median", round(statistics.median(values) / 100, 2),
              "über 10 %", sum(p > 1000 for p in values), "genau 10 %", values.count(1000))
    path = Path(__file__).resolve().parents[1] / "src/drop/calendar.js"
    lines = ["// python3 vision/Schwankungen.py --film",
             "// Bitstamp BTC/USD · absolute close-to-close change, in basis points.",
             "// Each array starts on 1 January UTC. See figures.js for the two periods.",
             "export const calendar = ["]
    for year, row in enumerate(rounded, start=2012):
        lines.append(f"  [ // {year}")
        for i in range(0, len(row), 23):
            lines.append("    " + ", ".join(map(str, row[i:i+23])) + ",")
        lines.append("  ],")
    path.write_text("\n".join(lines + ["];", ""]))


def run(daily=False):
    report, calendar, kept = [], [], []
    for year in range(2012, 2026):
        data = list(measurements(year))
        moves = [r for _, r, _, _ in data]
        level = annual(moves)
        active = [r for _, r, empty, prior in data if not (empty or prior)]
        filtered = annual(active)
        kept.append(filtered)
        print(year, len(moves), round(level, 2), len(active), round(filtered, 2), flush=True)
        for date, r, empty, prior in data:
            calendar.append([date.isoformat(), format(r, ".17g"), int(empty), int(prior)])
        report.append((year, len(moves), f"{level:.2f}"))
    for levels in ([float(row[2]) for row in report], kept):
        print("Mediane", *(round(statistics.median(half), 2) for half in (levels[:7], levels[7:])),
              "Anstiege", sum(b > a for a, b in zip(levels, levels[1:])))
    if daily:
        with Path(__file__).with_name("Tagesbewegungen.csv").open("w") as out:
            writer = csv.writer(out, lineterminator="\n")
            writer.writerow(["UTC", "ln(P(t)/P(t-1))", "Kein Umsatz t", "Kein Umsatz t-1"])
            writer.writerows(calendar)
    with Path(__file__).with_suffix(".csv").open("w") as out:
        writer = csv.writer(out, lineterminator="\n")
        writer.writerow(["Jahr", "Tagesrenditen", "BTC/USD annualisiert (%)"])
        writer.writerows(report)


if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--daily", action="store_true")
    args.add_argument("--film", action="store_true")
    options = args.parse_args()
    run(options.daily)
    if options.film:
        lights()
