#!/usr/bin/env python3
"""Convert a PDF to Markdown with marker, keeping a `<!-- pdf pages a-b -->` marker
before every chunk so readers can jump back to the PDF for figures.

Models load once; each chunk is written to .cache/ so an interrupted run resumes.
Usage: marker_chunk.py input.pdf output.md [chunk_size]
"""
import io
import os
import sys
import time
from pathlib import Path

os.environ["GRPC_VERBOSITY"] = "ERROR"
os.environ["GLOG_minloglevel"] = "2"

import pypdfium2 as pdfium
from marker.config.parser import ConfigParser
from marker.converters.pdf import PdfConverter
from marker.models import create_model_dict
from marker.output import text_from_rendered


def chunk_pdf(doc, start, end):
    buf = io.BytesIO()
    out = pdfium.PdfDocument.new()
    out.import_pages(doc, list(range(start - 1, end)))
    out.save(buf)
    buf.seek(0)
    return buf


def main(src, dst, chunk=8):
    src, dst = Path(src), Path(dst)
    cache = dst.parent / ".cache" / src.stem
    images_dir = dst.parent / "images" / src.stem
    cache.mkdir(parents=True, exist_ok=True)
    doc = pdfium.PdfDocument(str(src))
    total = len(doc)

    parser = ConfigParser({"output_format": "markdown", "disable_tqdm": True,
                           "mode": "balanced"})
    config = parser.generate_config_dict()
    config["disable_tqdm"] = True
    t0 = time.time()
    converter = PdfConverter(config=config, artifact_dict=create_model_dict(),
                             processor_list=parser.get_processors(),
                             renderer=parser.get_renderer())

    parts = []
    for start in range(1, total + 1, chunk):
        end = min(start + chunk - 1, total)
        part = cache / f"{start:05d}.md"
        if not part.exists():
            rendered = converter(chunk_pdf(doc, start, end))
            text, _, images = text_from_rendered(rendered)
            for name, img in (images or {}).items():
                images_dir.mkdir(parents=True, exist_ok=True)
                img.save(images_dir / name)
                text = text.replace(name, f"images/{src.stem}/{name}")
            part.write_text(text or "")
            print(f"{src.name} {start}-{end} ({time.time() - t0:.0f}s)", flush=True)
        parts.append(f"<!-- pdf pages {start}-{end} -->\n\n{part.read_text().strip()}")

    dst.write_text("\n\n".join(p for p in parts if p) + "\n")
    print(f"-> {dst} ({dst.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 8)
