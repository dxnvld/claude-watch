#!/bin/bash
# Render completo: ./render.sh salida.mp4 [procesos]. Necesita node+playwright y ffmpeg.
set -e; cd "$(dirname "$0")"; OUT=$1; P=${2:-4}; TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
DUR=$(python3 -c "import json;print(json.load(open('audio/times.json'))['END'])"); NF=$(python3 -c "print(round($DUR*60))")
pids=(); for i in $(seq 0 $((P-1))); do node render.js $((NF*i/P)) $((NF*(i+1)/P)) "$TMP/p$i.mp4" & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
for i in $(seq 0 $((P-1))); do echo "file '$TMP/p$i.mp4'"; done > "$TMP/l.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/l.txt" -i audio/mix.wav -c:v copy -c:a aac -b:a 256k -ar 48000 -t $DUR -movflags +faststart "$OUT"
