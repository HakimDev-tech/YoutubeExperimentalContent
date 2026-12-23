#!/usr/bin/env python3
"""Standalone CLI for the PCM16 trailing-silence trimmer used by the build."""
import argparse
from pathlib import Path
from build_audio import trim_tail

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("wav", type=Path)
    trim_tail(parser.parse_args().wav)
