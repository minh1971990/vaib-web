#!/usr/bin/env bash
# Compress MP4s for web/Bunny upload (same settings as showreel batch).
# Usage: ./scripts/compress-videos-for-web.sh [input_dir] [output_dir]

set -euo pipefail

INPUT_DIR="${1:-$HOME/Desktop/VAIB-PROJECTVIDS}"
OUTPUT_DIR="${2:-$HOME/Desktop/VAIB-PROJECTVIDS-compressed}"
FASTSTART_ONLY_MAX_MB=12

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg is required. Install with: brew install ffmpeg"
  exit 1
fi

if [[ ! -d "$INPUT_DIR" ]]; then
  echo "Input directory not found: $INPUT_DIR"
  exit 1
fi

mkdir -p "$OUTPUT_DIR"

encode_file() {
  local input_path="$1"
  local filename
  filename="$(basename "$input_path")"
  local output_path="$OUTPUT_DIR/$filename"
  local size_bytes size_mb

  size_bytes=$(stat -f%z "$input_path")
  size_mb=$(awk "BEGIN {printf \"%.1f\", $size_bytes / 1048576}")

  echo ""
  echo "=== $filename (${size_mb} MB) ==="

  if awk "BEGIN {exit !($size_mb < $FASTSTART_ONLY_MAX_MB)}"; then
    ffmpeg -y -hide_banner -loglevel error -i "$input_path" \
      -c copy -movflags +faststart "$output_path"
  else
    ffmpeg -y -hide_banner -loglevel error -i "$input_path" \
      -vf "scale=-2:720" -c:v libx264 -crf 23 -preset slow \
      -c:a aac -b:a 128k -movflags +faststart "$output_path"
  fi

  ls -lh "$output_path"
}

shopt -s nullglob
files=("$INPUT_DIR"/*.mp4 "$INPUT_DIR"/*.MP4 "$INPUT_DIR"/*.mov "$INPUT_DIR"/*.MOV)

if [[ ${#files[@]} -eq 0 ]]; then
  echo "No video files found in: $INPUT_DIR"
  exit 1
fi

echo "Input:  $INPUT_DIR"
echo "Output: $OUTPUT_DIR"
echo "Files:  ${#files[@]}"

for file in "${files[@]}"; do
  encode_file "$file"
done

echo ""
echo "=== Done ==="
du -sh "$OUTPUT_DIR"
ls -lh "$OUTPUT_DIR"
