#!/usr/bin/env python3
"""Download the SAT Suite Educator Question Bank into markdown.

    python3 "sat english/source/question-bank/fetch.py"            # everything
    QB_CACHE=/tmp/qb-cache python3 .../fetch.py                    # reuse raw JSON

The bank has no bulk text endpoint: the index (id, difficulty, domain, skill) is two
requests, but each item's text is its own request. 2,037 live items, so the fetch is
paced — a burst of ~230 concurrent requests gets the whole IP 403'd for half an hour.

Outputs, all next to this file:
    index.md             every item the index knows, with its label
    math.md              live Math items with text
    reading-writing.md   live Reading & Writing items with text
Raw JSON is cached in $QB_CACHE (default .raw/, gitignored) so a rerun is cheap.
"""
import json, os, pathlib, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

API = 'https://qbank-api.collegeboard.org/msreportingquestionbank-prod/questionbank'
HERE = pathlib.Path(__file__).resolve().parent
CACHE = pathlib.Path(os.environ.get('QB_CACHE', HERE / '.raw'))
HDRS = {'Content-Type': 'application/json',
        'Origin': 'https://satsuiteeducatorquestionbank.collegeboard.org',
        'Referer': 'https://satsuiteeducatorquestionbank.collegeboard.org/'}
SECTIONS = {'math': (2, 'H,P,Q,S', 'math.md', 'Math'),
            'rw': (1, 'INI,CAS,EOI,SEC', 'reading-writing.md', 'Reading & Writing')}
ASSESSMENTS = {'SAT': 99, 'PSAT/NMSQT & PSAT 10': 100, 'PSAT 8/9': 102}
DIFF = {'E': 'Easy', 'M': 'Medium', 'H': 'Hard'}


def post(path, body):
    req = urllib.request.Request(f'{API}/{path}', data=json.dumps(body).encode(), headers=HDRS)
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def get(path):
    with urllib.request.urlopen(f'{API}/{path}', timeout=90) as r:
        return json.load(r)


def text(s):
    """HTML → readable text. Math is MathML with an alttext spelling the expression out."""
    s = re.sub(r'<math[^>]*alttext="([^"]*)"[^>]*>.*?</math>', r' \1 ', s or '', flags=re.S)
    s = re.sub(r'<(?:p|br|li|tr|div)[^>]*>', '\n', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = (s.replace('&#62;', '>').replace('&#60;', '<').replace('&#38;', '&')
          .replace('&nbsp;', ' ').replace('&amp;', '&').replace('&quot;', '"')
          .replace('&#8217;', '’').replace('&#8220;', '“').replace('&#8221;', '”'))
    s = re.sub(r'[ \t]+', ' ', s)
    return re.sub(r'\n\s*\n+', '\n', s).strip()


def fetch_index():
    """Every (assessment, section) listing, merged. Same item appears in several."""
    rows = {}
    for name, asmt in ASSESSMENTS.items():
        for key, (test, domains, _, _) in SECTIONS.items():
            for q in post('digital/get-questions',
                          {'asmtEventId': asmt, 'test': test, 'domain': domains}):
                if q.get('external_id'):
                    rows.setdefault(q['external_id'], q)
            print(f'  index {name} {key}: {len(rows)} items', flush=True)
    return rows


def fetch_live():
    look = get('lookup')
    return look['mathLiveItems'], look['readingLiveItems']


def fetch_detail(ext, tries=40):
    f = CACHE / f'{ext}.json'
    if f.exists():
        return True
    for _ in range(tries):
        try:
            req = urllib.request.Request(f'{API}/digital/get-question',
                                         data=json.dumps({'external_id': ext}).encode(), headers=HDRS)
            with urllib.request.urlopen(req, timeout=90) as r:
                f.write_text(r.read().decode())
            time.sleep(0.12)
            return True
        except Exception as e:
            wait = 60 if '403' in str(e) else 2
            print(f'  {ext} {e} — waiting {wait}s', flush=True)
            time.sleep(wait)
    return False


def render(ext, d, meta):
    head = [f"### {meta['difficulty_text']} · band {meta['band']} · {meta['domain']} · {meta['skill']}",
            f'`{ext}`']
    body = []
    for field in ('stimulus', 'prompt', 'stem'):
        if d.get(field):
            body.append(text(d[field]))
    if d.get('answerOptions'):
        body.append('Choices: ' + ' '.join(
            f"{chr(65 + i)}) {text(o.get('content'))}" for i, o in enumerate(d['answerOptions'])))
    ans = d.get('correct_answer')
    if ans:
        ans = ', '.join(ans) if isinstance(ans, list) else str(ans)
        body.append(f'Answer: **{text(ans)}**')
    if d.get('rationale'):
        body.append('> ' + text(d['rationale']).replace('\n', '\n> '))
    return '\n\n'.join(head) + '\n\n' + '\n\n'.join(body)


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    print('index…', flush=True)
    index = fetch_index()
    math_live, rw_live = fetch_live()
    print(f'live items: {len(math_live)} math, {len(rw_live)} reading', flush=True)

    order = {k: (i, meta) for i, (k, meta) in enumerate(SECTIONS.items())}
    live = {'math': math_live, 'rw': rw_live}
    detail_ok, detail_bad = 0, []
    rendered = {'math': [], 'rw': []}
    for key, exts in live.items():
        for ext in exts:
            if fetch_detail(ext):
                detail_ok += 1
            else:
                detail_bad.append(ext)
    print(f'detail: {detail_ok} ok, {len(detail_bad)} failed', flush=True)

    for key, exts in live.items():
        title = SECTIONS[key][3]
        for ext in exts:
            f = CACHE / f'{ext}.json'
            if not f.exists():
                continue
            q = index.get(ext) or {}
            meta = {'difficulty_text': DIFF.get(q.get('difficulty'), 'not published'),
                    'band': q.get('score_band_range_cd') or '—',
                    'domain': q.get('primary_class_cd_desc') or 'not listed',
                    'skill': q.get('skill_desc') or 'not listed',
                    'section': key}
            rendered[key].append((DIFF.get(q.get('difficulty'), '4'), meta['band'] if meta['band'] != '—' else 9,
                                  meta['domain'], meta['skill'], ext,
                                  render(ext, json.loads(f.read_text()), meta)))
        rendered[key].sort()
        (HERE / SECTIONS[key][2]).write_text(
            f"# Question Bank — {title}\n\n"
            f"Every {title} item that is live (already on a full-length practice test), with the\n"
            f"difficulty label College Board publishes for it. Fetched by `fetch.py`; do not edit.\n\n"
            f"{len(rendered[key])} items, ordered by difficulty, then the bank's own 1–7 band, then\n"
            f"domain and skill.\n\n"
            + '\n\n'.join(r[5] for r in rendered[key]) + '\n')
        print(f'wrote {SECTIONS[key][2]} ({len(rendered[key])} items)', flush=True)

    lines = ['# Question Bank index', '',
             'Every item the bank lists, with the difficulty it publishes. Fetch with `fetch.py`;',
             'do not edit.', '',
             f'{len(index)} items across SAT, PSAT/NMSQT & PSAT 10, PSAT 8/9. An item that is also on a',
             'full-length practice test is *live* and appears in `math.md` or `reading-writing.md` with its text.', '',
             '| id | difficulty | band | domain | skill |', '|---|---|---|---|---|']
    for ext, q in sorted(index.items(), key=lambda kv: (kv[1]['primary_class_cd_desc'],
                                                        kv[1]['skill_desc'], kv[1]['difficulty'])):
        lines.append(f"| `{ext}` | {DIFF.get(q['difficulty'], '?')} | {q['score_band_range_cd']} | "
                     f"{q['primary_class_cd_desc']} | {q['skill_desc']} |")
    (HERE / 'index.md').write_text('\n'.join(lines) + '\n')
    print(f'wrote index.md ({len(index)} items)', flush=True)
    if detail_bad:
        print('FAILED:', detail_bad, file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
