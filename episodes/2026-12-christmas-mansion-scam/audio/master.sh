#!/bin/bash
# Rehace musica + efectos + mezcla final (audio/mix.wav a unos -14 LUFS, pico -1.5 dB)
set -e; cd "$(dirname "$0")"; python3 music.py; python3 mix.py
A="acompressor=threshold=-14dB:ratio=2:attack=8:release=120"
M=$(ffmpeg -hide_banner -i mix_raw.wav -af "$A,loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json" -f null - 2>&1 | sed -n '/{/,/}/p')
g(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i mix_raw.wav -af "$A,loudnorm=I=-14:TP=-1.5:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset)" -ar 48000 mix.wav
