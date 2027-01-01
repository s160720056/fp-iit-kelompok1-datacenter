#!/usr/bin/env bash
set -euo pipefail

# Argumen opsional: IP Wi-Fi PC Proxmox (default: 10.113.242.74)
PC_IP="${1:-10.113.242.74}"
SKIP_PROM="${SKIP_PROM:-0}"   # Set SKIP_PROM=1 hanya jika sengaja tanpa tunnel

BASE="$HOME/Desktop/FP_Bukti/UJ1_UJ2_UJ3"
JMX="$BASE/jmeter/plan-moodle.jmx"
OUT="$BASE/jmeter/runs/before_clean"
LOG_TS="$OUT/timestamps.csv"
PROM_DIR="$BASE/prometheus"
PROM_SCRIPT="$PROM_DIR/export-uj3-before-clean.py"
PROM_CSV="$PROM_DIR/uj3-before-clean-summary.csv"

HOST="172.16.123.132"
PORT="80"
PROTO="http"
URL="${PROTO}://${HOST}/login/index.php"

IDLE_SEC=600      # 10 menit idle (UJ-3)
WARMUP_SEC=60     # 1 menit warm-up (selaras after_l1l2_clean)
DUR_SEC=120       # 2 menit pengukuran
COOL_SEC=60       # 1 menit jeda antar-run
REPS=5
LEVELS=("L1:30" "L2:60" "L3:140")

# ------------------------------------------------------------------
# 0. Pengunci anti-dobel (aman untuk macOS karena tanpa flock)
# ------------------------------------------------------------------
LOCKDIR="/tmp/run-uj2-before-all.lock"
ACQUIRED_LOCK=0
cleanup() {
  if [ "$ACQUIRED_LOCK" -eq 1 ]; then
    rm -rf "$LOCKDIR"
  fi
}
trap cleanup EXIT INT TERM

if ! mkdir "$LOCKDIR" 2>/dev/null; then
  echo "STOP: Skrip run-uj2-before-all.sh sudah berjalan di tab lain ($LOCKDIR ada)."
  echo "Jika yakin tidak ada yang jalan, hapus manual: rm -rf $LOCKDIR"
  exit 1
fi
ACQUIRED_LOCK=1

if pgrep -f "ApacheJMeter.jar" >/dev/null 2>&1; then
  echo "STOP: Masih ada proses ApacheJMeter.jar yang aktif:"
  pgrep -fl "ApacheJMeter.jar" || true
  exit 1
fi

# ------------------------------------------------------------------
# 1. Pre-flight check lengkap
# ------------------------------------------------------------------
echo "=== PRE-FLIGHT CHECK (Target: ${PROTO}://${HOST}:${PORT}) ==="
command -v jmeter >/dev/null 2>&1 || { echo "STOP: jmeter tidak ditemukan di PATH."; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "STOP: python3 tidak ditemukan di PATH."; exit 1; }
[ -f "$JMX" ] || { echo "STOP: File JMX tidak ditemukan: $JMX"; exit 1; }

if ! netstat -rn | grep -q "172\.16\.123"; then
  echo "STOP: Static route 172.16.123.0/24 belum ada di MacBook."
  echo "Jalankan dulu: sudo route -n add -net 172.16.123.0/24 ${PC_IP}"
  exit 1
fi
echo "   [OK] Route 172.16.123.0/24 aktif."

if ! ping -c 2 -W 1000 172.16.123.1 >/dev/null 2>&1; then
  echo "STOP: Gateway vmbr0 (172.16.123.1) tidak merespons ping."
  echo "Cek IP PC Proxmox (${PC_IP}) atau sambungan Wi-Fi."
  exit 1
fi
echo "   [OK] Gateway 172.16.123.1 merespons."

# Warm hit #1 (pemanasan OPcache/InnoDB jika baru nyala) + hit #2 (wajib HTTP 200 & < 2s)
curl -s -o /dev/null --max-time 15 "$URL" || true
set +e
HIT2=$(curl -sS -o /dev/null --max-time 10 -w "%{http_code} %{time_total}" "$URL")
CURL_RC=$?
set -e
if [ "$CURL_RC" -ne 0 ]; then
  echo "STOP: curl gagal (exit=$CURL_RC, output='$HIT2') saat mengakses $URL"
  exit 1
fi
python3 - "$HIT2" <<'PY'
import sys
code, t = sys.argv[1].split()
t_val = float(t)
print(f"   HTTP warm hit: code={code}, time={t_val:.3f}s")
if code != "200":
    print("STOP: Halaman login tidak mengembalikan HTTP 200.")
    sys.exit(1)
if t_val >= 2.0:
    print("STOP: Respons warm hit >= 2.0s (terlalu lambat; cek jaringan Wi-Fi atau layanan VM 100).")
    sys.exit(1)
PY

if [ "$SKIP_PROM" != "1" ]; then
  if ! curl -sf --max-time 5 http://127.0.0.1:9090/-/ready >/dev/null; then
    echo "STOP: Tunnel Prometheus (127.0.0.1:9090) belum aktif."
    echo "Buka di Tab 1 MacBook:"
    echo "  ssh -N -L 9090:127.0.0.1:9090 -J root@${PC_IP} vmmon@10.10.10.13"
    echo "(Atau jalankan dengan SKIP_PROM=1 jika sengaja ingin mengekspor Prometheus nanti.)"
    exit 1
  fi
  python3 - <<'PY'
import json, sys, urllib.request
required = {"10.10.10.1:9100", "10.10.10.20:9100", "10.10.10.13:9100"}
data = json.loads(urllib.request.urlopen("http://127.0.0.1:9090/api/v1/targets", timeout=5).read().decode())
active = data["data"]["activeTargets"]
status = {}
envs = {}
for t in active:
    inst = t["labels"].get("instance", "")
    status[inst] = t.get("health", "")
    envs[inst] = t["labels"].get("env", "")
missing = [i for i in sorted(required) if status.get(i) != "up"]
for i in sorted(required):
    print(f"   [PROM] {i}: health={status.get(i, 'TIDAK_DITEMUKAN')} env={envs.get(i, '-')}")
if missing:
    print("STOP: Target Prometheus belum UP semua:", ", ".join(missing))
    sys.exit(1)
bad_env = [i for i in sorted(required) if envs.get(i) != "before"]
if bad_env:
    print("STOP: Label env target bukan 'before' pada:", ", ".join(bad_env))
    sys.exit(1)
PY
fi

# ------------------------------------------------------------------
# 2. Siapkan folder output bersih (cadangkan jika sudah ada)
# ------------------------------------------------------------------
if [ -d "$OUT" ]; then
  BAK="${OUT}.bak_$(date +%Y%m%d_%H%M%S)"
  echo "   [INFO] Folder lama dipindah ke: $BAK"
  mv "$OUT" "$BAK"
fi
mkdir -p "$OUT" "$PROM_DIR"
echo "phase,level,rep,threads,start_epoch,end_epoch" > "$LOG_TS"
now_epoch() { python3 -c 'import time; print(f"{time.time():.3f}")'; }

# ------------------------------------------------------------------
# 3. Eksekusi penuh: IDLE + L1 + L2 + L3 (total ~70-75 menit)
# ------------------------------------------------------------------
echo ""
echo "=== MULAI UJI BEFORE BERSIH -> ${OUT} ==="
echo "[$(date +%T)] Mulai rekam IDLE (${IDLE_SEC}s)..."
T0=$(now_epoch)
sleep "$IDLE_SEC"
T1=$(now_epoch)
echo "idle,IDLE,0,0,${T0},${T1}" >> "$LOG_TS"

for ITEM in "${LEVELS[@]}"; do
  LVL="${ITEM%%:*}"
  THR="${ITEM##*:}"
  for REP in $(seq 1 "$REPS"); do
    DIR="$OUT/${LVL}/rep${REP}"
    mkdir -p "$DIR"

    echo "[$(date +%T)] ${LVL} (${THR} thr) rep ${REP}/${REPS} — warm-up ${WARMUP_SEC}s..."
    jmeter -n -t "$JMX" \
      -Jhost="$HOST" -Jport="$PORT" -Jproto="$PROTO" \
      -Jthreads="$THR" -Jramp=15 -Jduration="$WARMUP_SEC" \
      -l "$DIR/warmup.jtl" >/dev/null

    echo "[$(date +%T)] ${LVL} (${THR} thr) rep ${REP}/${REPS} — UKUR ${DUR_SEC}s..."
    T0=$(now_epoch)
    jmeter -n -t "$JMX" \
      -Jhost="$HOST" -Jport="$PORT" -Jproto="$PROTO" \
      -Jthreads="$THR" -Jramp=15 -Jduration="$DUR_SEC" \
      -l "$DIR/result.jtl" -e -o "$DIR/html" >/dev/null
    T1=$(now_epoch)
    echo "measure,${LVL},${REP},${THR},${T0},${T1}" >> "$LOG_TS"

    python3 - "$LVL" "$REP" "$DIR/html/statistics.json" <<'PY'
import json, sys
lvl, rep, path = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(path))["Total"]
print(f"   -> {lvl} r{rep}: avg={d['meanResTime']:.1f}ms | p95={d['pct2ResTime']:.1f}ms | thr={d['throughput']:.2f}/s | err={d['errorPct']:.2f}%")
PY

    echo "[$(date +%T)] Jeda ${COOL_SEC}s..."
    sleep "$COOL_SEC"
  done
done

# ------------------------------------------------------------------
# 4. Rekap otomatis UJ-2 (validasi 16 baris, error, & delta vs after)
# ------------------------------------------------------------------
echo ""
echo "=== REKAP UJ-2 (BEFORE CLEAN) ==="
python3 - "$OUT" <<'PY'
import csv, json, pathlib, statistics, sys
from collections import Counter

out_dir = pathlib.Path(sys.argv[1])
ts_file = out_dir / "timestamps.csv"
sum_csv = out_dir / "uj2-before-clean-summary.csv"
sum_txt = out_dir / "uj2-before-clean-summary.txt"

after_ref = {
    "L1": (174.70, 410.02, 30.56, 0.00),
    "L2": (259.28, 620.66, 55.63, 0.00),
    "L3": (702.58, 1686.46, 90.29, 0.08),
}

lines = []
with open(ts_file, newline="") as f:
    ts_rows = list(csv.DictReader(f))
lines.append(f"Total baris data timestamps.csv: {len(ts_rows)} (target: 16)")
if len(ts_rows) != 16:
    lines.append("PERINGATAN: jumlah baris timestamps.csv bukan 16!")

summary_rows = []
for lvl in ("L1", "L2", "L3"):
    avgs, p95s, thrs, errs = [], [], [], []
    lines.append(f"\n=== {lvl} ===")
    for r in range(1, 6):
        rep_dir = out_dir / lvl / f"rep{r}"
        d = json.loads((rep_dir / "html/statistics.json").read_text())["Total"]
        avgs.append(d["meanResTime"])
        p95s.append(d["pct2ResTime"])
        thrs.append(d["throughput"])
        errs.append(d["errorPct"])
        c = Counter()
        with open(rep_dir / "result.jtl", newline="") as jf:
            for row in csv.DictReader(jf):
                if row["success"].lower() != "true":
                    c[(row["responseCode"][:35], row["responseMessage"][:35])] += 1
        err_txt = ", ".join(f"{v}x[{k[0]}|{k[1]}]" for k, v in c.most_common(3)) or "-"
        lines.append(
            f"  r{r}: req={d['sampleCount']:>5} | avg={d['meanResTime']:>7.1f}ms | "
            f"p95={d['pct2ResTime']:>8.1f}ms | thr={d['throughput']:>5.2f}/s | "
            f"err={d['errorPct']:>5.2f}% | {err_txt}"
        )
    def stat(arr):
        return (statistics.mean(arr), statistics.stdev(arr), statistics.median(arr), min(arr), max(arr))
    ma, sa, meda, mina, maxa = stat(avgs)
    mp, sp, medp, minp, maxp = stat(p95s)
    mt, st, medt, mint, maxt = stat(thrs)
    me, se, mede, mine, maxe = stat(errs)
    lines.append(
        f"  RINGKASAN {lvl} (n=5): avg={ma:.2f}±{sa:.2f}ms (med {meda:.1f}, min {mina:.1f}, max {maxa:.1f}) | "
        f"p95={mp:.2f}±{sp:.2f}ms (med {medp:.1f}) | thr={mt:.2f}±{st:.2f}/s (med {medt:.2f}) | "
        f"err={me:.2f}±{se:.2f}%"
    )
    a_avg, a_p95, a_thr, a_err = after_ref[lvl]
    lines.append(
        f"  vs AFTER ref       : avg={a_avg:.2f}ms ({(a_avg-ma)/ma*100:+.1f}%) | "
        f"p95={a_p95:.2f}ms ({(a_p95-mp)/mp*100:+.1f}%) | "
        f"thr={a_thr:.2f}/s ({(a_thr-mt)/mt*100:+.1f}%) | err={a_err:.2f}%"
    )
    summary_rows.append({
        "level": lvl, "n": 5,
        "avg_mean_ms": round(ma, 2), "avg_std_ms": round(sa, 2), "avg_med_ms": round(meda, 2),
        "avg_min_ms": round(mina, 2), "avg_max_ms": round(maxa, 2),
        "p95_mean_ms": round(mp, 2), "p95_std_ms": round(sp, 2), "p95_med_ms": round(medp, 2),
        "thr_mean_rps": round(mt, 2), "thr_std_rps": round(st, 2), "thr_med_rps": round(medt, 2),
        "err_mean_pct": round(me, 2), "err_std_pct": round(se, 2),
    })

with open(sum_csv, "w", newline="") as cf:
    w = csv.DictWriter(cf, fieldnames=list(summary_rows[0].keys()))
    w.writeheader()
    w.writerows(summary_rows)

text = "\n".join(lines)
sum_txt.write_text(text + "\n")
print(text)
print(f"\nTersimpan: {sum_csv}")
print(f"Tersimpan: {sum_txt}")
PY

# ------------------------------------------------------------------
# 5. Simpan skrip ekspor UJ-3 & langsung jalankan jika tunnel aktif
# ------------------------------------------------------------------
cat <<'PYEOF' > "$PROM_SCRIPT"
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
PYEOF

echo ""
echo "=== EKSPOR UJ-3 (PROMETHEUS) ==="
if curl -sf --max-time 5 http://127.0.0.1:9090/-/ready >/dev/null; then
  python3 "$PROM_SCRIPT"
else
  echo "PERINGATAN: Tunnel Prometheus belum aktif; buka tunnel lalu jalankan manual:"
  echo "  python3 $PROM_SCRIPT"
fi

echo ""
echo "[$(date +%T)] SELESAI SEMUA! Log waktu: $LOG_TS"
