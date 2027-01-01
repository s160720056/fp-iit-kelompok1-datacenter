#!/usr/bin/env bash
set -u

URL="${1:-https://172.16.123.133/login/index.php}"
MAINT_STR="${2:-undergoing maintenance}"
OUT="${3:-$HOME/Desktop/FP_Bukti/UJ1_UJ2_UJ3/probe/probe.csv}"

BODY=$(mktemp)
trap 'rm -f "$BODY"' EXIT

if [ ! -f "$OUT" ]; then
  echo "epoch,http_code,is_maint" > "$OUT"
fi

echo "Probe HTTPS -> $URL | frasa='$MAINT_STR' | log=$OUT (Ctrl+C untuk stop)"
while true; do
  : > "$BODY"
  TS=$(python3 -c 'import time; print(f"{time.time():.3f}")')
  CODE=$(curl -sk --max-time 2 -o "$BODY" -w "%{http_code}" "$URL" || echo "000")
  if [[ "$CODE" == "503" ]] || grep -qi "$MAINT_STR" "$BODY"; then
    MAINT=1
  else
    MAINT=0
  fi
  echo "${TS},${CODE},${MAINT}" | tee -a "$OUT"
  sleep 1
done
