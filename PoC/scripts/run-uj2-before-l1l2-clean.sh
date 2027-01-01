#!/usr/bin/env bash
set -euo pipefail

if pgrep -f "ApacheJMeter.jar" >/dev/null; then
  echo "STOP: Masih ada ApacheJMeter.jar berjalan! Cek: pgrep -fl ApacheJMeter"
  exit 1
fi

BASE="$HOME/Desktop/FP_Bukti/UJ1_UJ2_UJ3"
JMX="$BASE/jmeter/plan-moodle.jmx"
OUT="$BASE/jmeter/runs/before_l1l2_clean"
LOG_TS="$OUT/timestamps.csv"

HOST="172.16.123.132"
PORT="80"
PROTO="http"

IDLE_SEC=600      # 10 menit idle bersih (UJ-3)
WARMUP_SEC=60     # 1 menit warm-up (selaras after_l1l2_clean)
DUR_SEC=120       # 2 menit pengukuran
COOL_SEC=60       # 1 menit jeda antar-run
REPS=5

LEVELS=("L1:30" "L2:60")

mkdir -p "$OUT"
echo "phase,level,rep,threads,start_epoch,end_epoch" > "$LOG_TS"
now_epoch() { python3 -c 'import time; print(f"{time.time():.3f}")'; }

echo "=== TARGET: ${PROTO}://${HOST}:${PORT}/login/index.php -> ${OUT} ==="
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
    rm -rf "$DIR" && mkdir -p "$DIR"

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
echo "[$(date +%T)] SELESAI before_l1l2_clean! Log waktu: $LOG_TS"
