#!/usr/bin/env python3
"""Check every difficulty label in the decks against the Question Bank source.

This is a consistency check, not a proof: it catches a label that drifted from the id it cites,
not a wrong id. Re-derive the ids with `../source/question-bank/match.py` if a question changes.

Each question carries the bank's item id (`qb:`) and the label it was given (`d:`, `band:`).
This reads both out of the deck files and looks the id up under
`../source/question-bank/{math,reading-writing}/`, which `fetch.py` wrote.

    python3 "sat english/sat deck/check-labels.py"
"""
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
BANK = HERE.parent / 'source' / 'question-bank'
DECKS = {'math': (HERE / 'math.deck.js', BANK / 'math'),
         'english': (HERE / 'english.deck.js', BANK / 'reading-writing')}
QRE = re.compile(r"d:'([^']*)', band:(\d+), skill:'[^']*', qb:(?:'([^']*)'|(null))")


def bank_labels(path):
    """id -> (difficulty, band), from the `### Easy · band 1 · …` heading above each id."""
    labels, head = {}, None
    for f in sorted(path.rglob('*.md')):
        for line in f.read_text().splitlines():
            m = re.match(r'### (\w[\w ]*) · band (\d+|—) ·', line)
            if m:
                head = (m.group(1), m.group(2))
            m = re.match(r'`([0-9a-f-]{36})`$', line)
            if m and head:
                labels[m.group(1)] = head
    return labels


def main():
    bad = 0
    for name, (deck, source) in DECKS.items():
        labels = bank_labels(source)
        rows = QRE.findall(deck.read_text())
        if not rows:
            print(f'{name}: no labelled questions found — did the deck regress?')
            return 1
        for diff, band, qb, null in rows:
            if null:                  # no bank copy: nothing to check
                continue
            want = labels.get(qb)
            if want is None:
                print(f'{name}: {qb} not in {source.name}')
                bad += 1
            elif want != (diff, str(band) if int(band) else '—'):
                print(f'{name}: {qb} deck says {diff}/{band}, bank says {want[0]}/{want[1]}')
                bad += 1
        print(f'{name}: {len(rows)} labelled, {len(rows) - bad if not bad else "?"} agree')
    if bad:
        return 1
    print('all labels match the bank')


if __name__ == '__main__':
    sys.exit(main())
