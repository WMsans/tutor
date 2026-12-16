#!/usr/bin/env bash
#
# md2pdf.sh — render a markdown homework packet to PDF, one section per page.
#
# Usage:
#   ./md2pdf.sh lecture-01/lecture-01-homework.md [output.pdf]
#
# Converts Obsidian-style image links `![[file.png]]` to standard images,
# rasterises SVG figures (XeLaTeX cannot embed SVG), starts each H1/H2 section
# on a new page, and preserves line breaks inside derivations. Figure widths
# are clamped to the text block so oversized scans don't run into the margin.
# Replaces the output file if it already exists.
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <input.md> [output.pdf]" >&2
  exit 1
fi

input="$1"
output="${2:-${input%.md}.pdf}"

if [[ ! -f "$input" ]]; then
  echo "Error: input file not found: $input" >&2
  exit 1
fi

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
md_dir="$(cd "$(dirname "$input")" && pwd)"
build="$(mktemp -d)"
tmp_md="$build/input.md"
trap 'rm -rf "$build"' EXIT

sed 's/!\[\[\([^]]*\)\]\]/![\1](\1)/g' "$input" > "$tmp_md"

# XeLaTeX can't read SVG, so give pandoc a converted PDF per figure.
n=0
for ref in $(grep -oE '\]\([^)]*\.svg\)' "$tmp_md" | sed -E 's/^\]\(//; s/\)$//'); do
  src="$md_dir/$ref"
  if [[ ! -f "$src" ]]; then
    echo "Error: figure not found: $ref" >&2
    exit 1
  fi
  n=$((n + 1))
  out="$build/figure-$n.pdf"
  rsvg-convert -f pdf -o "$out" "$src"
  sed -i "s#($ref)#($out)#g" "$tmp_md"
done

cat > "$build/header.tex" <<'EOF'
\usepackage[export]{adjustbox}
\setkeys{Gin}{max width=\linewidth, max height=0.42\textheight, keepaspectratio}
EOF

pandoc "$tmp_md" \
  -f markdown+hard_line_breaks-implicit_figures \
  -o "$output" \
  --pdf-engine=xelatex \
  --lua-filter="$script_dir/pagebreak.lua" \
  --resource-path="$md_dir:." \
  --include-in-header="$build/header.tex" \
  -V geometry:margin=1in \
  -V monofont="DejaVu Sans Mono"

echo "Wrote $output"
