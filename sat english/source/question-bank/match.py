#!/usr/bin/env python3
"""Work out which bank item each deck question came from.

The bank publishes no provenance — nothing says "Practice Test 8, Module 1, Question 1" — so this
compares text. A question and its bank copy share the whole item (passage, stem, choices) *and* the
line that asks for something; two bank items built on the same passage share only the passage, so
the ask is scored separately.

    python3 fetch.py                                        # once, to fill .raw/
    python3 match.py                                        # prints the match for every deck question

Run it after editing a deck question; paste the id and label into the deck's `d:` / `band:` /
`skill:` / `qb:` fields. `check-labels.py` in the deck folder verifies what you pasted.
"""
import glob, html, json, pathlib, re
from collections import Counter

HERE = pathlib.Path(__file__).resolve().parent
DECK = HERE.parent.parent / 'sat deck'
CACHE = HERE / '.raw'
STOP = set('''startfraction endfraction frac over plus equals minus times left right parenthesis
startroot endroot rootidx sqrt cdot startlayout endlayout begin end text square open close bracket
lbrace rbrace starttable endtable baseline degree circ pi upper lower neg'''.split())
LOW_CONFIDENCE = 0.6


def plain(s):
    s = re.sub(r'<math[^>]*alttext="([^"]*)"[^>]*>.*?</math>',
               lambda m: ' ' + html.unescape(m.group(1)) + ' ', s or '', flags=re.S)
    return html.unescape(re.sub(r'<[^>]+>', ' ', s))


def toks(s):
    s = (s or '').replace('\\%', ' percent ').replace('%', ' percent ')
    s = re.sub(r'\\(?:frac|dfrac|tfrac|sqrt|text|mathrm|left|right|cdot|times|div|pi|circ)\b', ' ', s)
    return [w for w in re.findall(r'[A-Za-z]+|\d+(?:\.\d+)?', s.replace('\\', ' ').lower())
            if w not in STOP]


def dice(a, b):
    ca, cb = Counter(a), Counter(b)
    if not ca or not cb:
        return 0.0
    return 2 * sum((ca & cb).values()) / (sum(ca.values()) + sum(cb.values()))


def deck_parts(q):
    """(whole item, the ask)."""
    paras = [p for p in q.get('stem', '').split('\n\n') if p.strip()]
    table = json.dumps(q['table']) if q.get('table') else ''
    whole = toks(' '.join([q.get('pre', ''), q.get('math', ''), q.get('stem', ''), table] +
                          list(q.get('choices') or [])))
    return whole, toks((q.get('math', '') + ' ' + (paras[-1] if paras else '')))


def bank_parts(d):
    opts = ' '.join(str(o.get('content') or '') for o in d.get('answerOptions') or [])
    whole = toks(plain(' '.join(str(d.get(k) or '') for k in ('stimulus', 'prompt', 'stem')) + ' ' + opts))
    return whole, toks(plain(d.get('stem')))


def score(a, b):
    return dice(a[0], b[0]) * (0.55 + 0.45 * dice(a[1], b[1]))


def labels():
    """id -> (difficulty, band, domain, skill), read back out of index/."""
    out = {}
    for path in sorted((HERE / 'index').rglob('*.md')):
        for line in path.read_text().splitlines():
            m = re.match(r'\| `([0-9a-f-]{36})` \| (\w+) \| (\d+) \| ([^|]+?) \| ([^|]+?) \|$', line)
            if m:
                out[m.group(1)] = {'difficulty': m.group(2), 'score_band_range_cd': m.group(3),
                                   'primary_class_cd_desc': m.group(4), 'skill_desc': m.group(5)}
    return out


def main():
    meta = labels()
    items = []
    for f in glob.glob(str(CACHE / '*.json')):
        ext = pathlib.Path(f).stem
        items.append((meta.get(ext, {}), ext, bank_parts(json.load(open(f)))))
    if not items:
        raise SystemExit('no cached items — run fetch.py first')
    print(f'{len(items)} bank items, {len(meta)} labelled\n')
    for deck_file in sorted(DECK.glob('*.deck.js')):
        text = deck_file.read_text()
        print(f'== {deck_file.name}')
        for stem, src in _questions(text):
            scored = sorted(((score(deck_parts(stem), it[2]), it) for it in items), key=lambda x: -x[0])
            best, second = scored[0], scored[1][0]
            m = best[1][0]
            flag = '  ← check' if best[0] < LOW_CONFIDENCE else ''
            print(f"{best[0]:.2f} (+{best[0] - second:.2f}) {m.get('difficulty', '?'):7s} "
                  f"{str(m.get('score_band_range_cd', '?')):2s} {m.get('skill_desc', '?'):40.40s} "
                  f"{src}  qb:{best[1][1]}{flag}")


def _questions(text):
    """(question object, src) for each block in a deck file, without executing it."""
    starts = [m.start() for m in re.finditer(r'^    \{ t:\d+,', text, re.M)]
    for a, b in zip(starts, starts[1:] + [text.rindex('\n  ],')]):
        block = text[a:b]
        src = re.search(r"src:'([^']*)'", block)
        if not src:
            continue
        obj = {}
        for field in ('pre', 'math', 'stem'):
            v = re.search(rf"\b{field}:'((?:[^'\\]|\\.)*)'", block)
            if v:
                obj[field] = v.group(1)
        ch = re.search(r"choices:\[(.*?)\]", block, re.S)
        if ch:
            obj['choices'] = re.findall(r"'((?:[^'\\]|\\.)*)'", ch.group(1))
        tb = re.search(r"table:\{.*?\}\s*,", block, re.S)
        if tb:
            obj['table'] = True
        yield obj, src.group(1)


if __name__ == '__main__':
    main()
