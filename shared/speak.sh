#!/bin/sh
# shared/speak.sh <film> [en|de] [line ...]: lets the narrator speak what is new. One after the other, the graphics card has room for one.
cd "$(dirname "$0")/.." && T="${SPEAK_ENV:-$HOME/.cache/ascent-voice}"
HF_HOME="$T/hf" PYTHONUNBUFFERED=1 PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True TRITON_DEFAULT_FP_FUSION=1 flock /tmp/ascent-speak.lock "$T/env/bin/python" shared/together/speak.py "$@" 2>"$T/speak-$1.log" || { tail -5 "$T/speak-$1.log"; exit 1; }
