#!/usr/bin/env python3
r"""Fix the two systematic infinity mis-reads in the marker OCR of OpenStax 2e:
'œ' (always infinity) and '\omega' standing in for infinity in interval and
limit contexts. Legitimate omega (\omega t, \omega = ...) is left alone."""
import re
import sys

INF = re.compile(r"(?:(?<=[,\-(–\[])\s*|(?<=\\to )\s*|(?<=→)\s*)\\omega(?=\s*[\)\],.]|,|\\\$|$)")
text = open(sys.argv[1], encoding="utf-8").read()
n_oe = text.count("œ")
text = text.replace("œ", r"\infty")
text, n_om = INF.subn(r"\\infty", text)
open(sys.argv[1], "w", encoding="utf-8").write(text)
print(f"{sys.argv[1]}: oe->infty {n_oe}, omega->infty {n_om}")
