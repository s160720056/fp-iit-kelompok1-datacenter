import csv, json, pathlib, statistics, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

WIB = timezone(timedelta(hours=7))
BASE = pathlib.Path.home() / "Desktop/FP_Bukti/UJ1_UJ2_UJ3"
TS_FILE = BASE / "jmeter/runs/before_clean/timestamps.csv"
OUT_CSV = BASE / "prometheus/uj3-before-clean-summary.csv"
PROM = "http://127.0.0.1:9090/api/v1/query_range"

DISK_RE = 'sd[a-z]+|vd[a-z]+|nvme[0-9]+n[0-9]+'
QUERIES = {
    "cpu_pct":        '100 - (avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[1m])) * 100)',
    "cpu_steal_pct":  'avg by (instance) (rate(node_cpu_seconds_total{mode="steal"}[1m])) * 100',
    "ram_used_gb":    '(node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes) / 1024 / 1024 / 1024',
    "ram_util_pct":   '(1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)) * 100',
    "swap_used_mb":   '(node_memory_SwapTotal_bytes - node_memory_SwapFree_bytes) / 1024 / 1024',
    "disk_iops":      f'sum by (instance) (rate(node_disk_reads_completed_total{{device=~"{DISK_RE}"}}[1m]) + rate(node_disk_writes_completed_total{{device=~"{DISK_RE}"}}[1m]))',
    "disk_mbs":       f'sum by (instance) (rate(node_disk_read_bytes_total{{device=~"{DISK_RE}"}}[1m]) + rate(node_disk_written_bytes_total{{device=~"{DISK_RE}"}}[1m])) / 1024 / 1024',
    "disk_time_s":    f'sum by (instance) (rate(node_disk_read_time_seconds_total{{device=~"{DISK_RE}"}}[1m]) + rate(node_disk_write_time_seconds_total{{device=~"{DISK_RE}"}}[1m]))',
    "net_mbps_all":   'sum by (instance, device) ((rate(node_network_receive_bytes_total{device=~"vmbr0|vmbr1|ens18|ens19|wlp6s0"}[1m]) + rate(node_network_transmit_bytes_total{device=~"vmbr0|vmbr1|ens18|ens19|wlp6s0"}[1m])) * 8 / 1000000)',
}

def prom_range(q, start, end, step="15s"):
    url = PROM + "?" + urllib.parse.urlencode({"query": q, "start": start, "end": end, "step": step})
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.loads(r.read().decode())["data"]["result"]

OUT_CSV.parent.mkdir(parents=True, exist_ok=True)
out_rows = []
with open(TS_FILE, newline="") as f:
    for row in csv.DictReader(f):
        label = f"{row['level']}_r{row['rep']}"
        t0, t1 = float(row["start_epoch"]), float(row["end_epoch"])
        w_start = datetime.fromtimestamp(t0, WIB).strftime("%H:%M:%S")
        w_end = datetime.fromtimestamp(t1, WIB).strftime("%H:%M:%S")
        iops_series, time_series = {}, {}

        for metric, q in QUERIES.items():
            for s in prom_range(q, t0, t1):
                inst = s["metric"].get("instance", "?")
                dev = s["metric"].get("device", "")
                vals = [float(v[1]) for v in s["values"] if v[1] not in ("NaN", "+Inf", "-Inf")]
                if not vals:
                    continue
                if metric == "disk_iops":
                    iops_series[inst] = vals
                if metric == "disk_time_s":
                    time_series[inst] = vals
                    continue
                out_rows.append({
                    "window": label, "wib_time": f"{w_start}-{w_end}",
                    "instance": inst, "device": dev, "metric": metric,
                    "avg": round(statistics.mean(vals), 4),
                    "max": round(max(vals), 4),
                })

        for inst, tvals in time_series.items():
            ivals = iops_series.get(inst, [])
            lat = [(tv / iv) * 1000 for tv, iv in zip(tvals, ivals) if iv > 0.01]
            if lat:
                out_rows.append({
                    "window": label, "wib_time": f"{w_start}-{w_end}",
                    "instance": inst, "device": "", "metric": "disk_lat_ms",
                    "avg": round(statistics.mean(lat), 4),
                    "max": round(max(lat), 4),
                })

with open(OUT_CSV, "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["window", "wib_time", "instance", "device", "metric", "avg", "max"])
    w.writeheader()
    w.writerows(out_rows)

print(f"Tersimpan {len(out_rows)} baris ke {OUT_CSV}")
