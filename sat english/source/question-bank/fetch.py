#!/usr/bin/env python3
"""Download the SAT Suite Educator Question Bank into markdown.

    python3 "sat english/source/question-bank/fetch.py"            # everything
    QB_CACHE=/tmp/qb-cache python3 .../fetch.py                    # reuse raw JSON

The bank has no bulk text endpoint: the index (id, difficulty, domain, skill) is two
requests, but each item's text is its own request. 2,037 live items, so the fetch is
paced — a burst of ~230 concurrent requests gets the whole IP 403'd for half an hour.

Outputs, in folders next to this file (one file per domain · skill · difficulty):
    math/<domain>/<skill>/<difficulty>.md              live Math items with text
    reading-writing/<domain>/<skill>/<difficulty>.md   live Reading & Writing items with text
    index/<section>/<domain>/<skill>.md                every listed item, label only, no text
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
SECTIONS = {'math': (2, 'H,P,Q,S', 'math', 'Math'),
            'rw': (1, 'INI,CAS,EOI,SEC', 'reading-writing', 'Reading & Writing')}
ASSESSMENTS = {'SAT': 99, 'PSAT/NMSQT & PSAT 10': 100, 'PSAT 8/9': 102}
DIFF = {'E': 'Easy', 'M': 'Medium', 'H': 'Hard'}
DIFF_RANK = {'Easy': 0, 'Medium': 1, 'Hard': 2, 'not published': 3}
# Which folder an item's domain belongs in. The bank lists no other domain.
DOMAIN_SECTION = {'Algebra': 'math', 'Advanced Math': 'math',
                  'Problem-Solving and Data Analysis': 'math',
                  'Geometry and Trigonometry': 'math',
                  'Information and Ideas': 'reading-writing', 'Craft and Structure': 'reading-writing',
                  'Expression of Ideas': 'reading-writing',
                  'Standard English Conventions': 'reading-writing'}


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
    head = [f"### {meta['difficulty']} · band {meta['band']} · {meta['domain']} · {meta['skill']}",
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


def slug(s):
    """Folder name for a bank label: 'Cross-Text Connections ' -> cross-text-connections."""
    return re.sub(r'[^a-z0-9]+', '-', (s or '').strip().lower()).strip('-') or 'unlisted'


def write_tree(rows, key):
    """One file per domain · skill · difficulty. `rows` arrives in display order."""
    title = SECTIONS[key][3]
    groups = {}
    for r in rows:
        groups.setdefault((slug(r['domain']), slug(r['skill']), slug(r['difficulty'])),
                          (r, []))[1].append(r['text'])
    for (d_slug, s_slug, f_slug), (first, texts) in groups.items():
        d = HERE / SECTIONS[key][2] / d_slug / s_slug
        d.mkdir(parents=True, exist_ok=True)
        (d / f'{f_slug}.md').write_text(
            f"# {title} · {first['domain']} · {first['skill']} · {first['difficulty']}\n\n"
            f'{len(texts)} live items, with the difficulty College Board publishes for each.\n'
            f'Fetched by `fetch.py`; do not edit.\n\n' + '\n\n'.join(texts) + '\n')
    print(f'wrote {SECTIONS[key][2]}/ ({len(rows)} items, {len(groups)} files)', flush=True)


def write_index(index):
    """Every listed item, bucketed the same way, id and label only."""
    groups = {}
    for ext, q in sorted(index.items(), key=lambda kv: (kv[1]['primary_class_cd_desc'],
                                                        kv[1]['skill_desc'], kv[1]['difficulty'])):
        groups.setdefault((slug(q['primary_class_cd_desc']), slug(q['skill_desc'])),
                          (q, []))[1].append(
            f"| `{ext}` | {DIFF.get(q['difficulty'], '?')} | {q['score_band_range_cd']} | "
            f"{q['primary_class_cd_desc']} | {q['skill_desc']} |")
    for (d_slug, s_slug), (first, rows) in groups.items():
        d = HERE / 'index' / DOMAIN_SECTION.get(first['primary_class_cd_desc'], 'other') / d_slug
        d.mkdir(parents=True, exist_ok=True)
        (d / f'{s_slug}.md').write_text(
            f"# Question Bank index · {first['primary_class_cd_desc']} · {first['skill_desc']}\n\n"
            f'{len(rows)} items the bank lists in this skill, with the difficulty it publishes.\n'
            f'No text. Items also on a full-length practice test are *live* and live in\n'
            f'`../../../[math|reading-writing]/' + d_slug + '/' + s_slug + '/`.\n'
            'Fetch with `fetch.py`; do not edit.\n\n'
            '| id | difficulty | band | domain | skill |\n|---|---|---|---|---|\n'
            + '\n'.join(rows) + '\n')
    print(f'wrote index/ ({len(index)} items, {len(groups)} files)', flush=True)


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    print('index…', flush=True)
    index = fetch_index()
    math_live, rw_live = fetch_live()
    print(f'live items: {len(math_live)} math, {len(rw_live)} reading', flush=True)

    live = {'math': math_live, 'rw': rw_live}
    detail_ok, detail_bad = 0, []
    for key, exts in live.items():
        for ext in exts:
            if fetch_detail(ext):
                detail_ok += 1
            else:
                detail_bad.append(ext)
    print(f'detail: {detail_ok} ok, {len(detail_bad)} failed', flush=True)

    for key, exts in live.items():
        rows = []
        for ext in exts:
            f = CACHE / f'{ext}.json'
            if not f.exists():
                continue
            q = index.get(ext) or {}
            meta = {'difficulty': DIFF.get(q.get('difficulty'), 'not published'),
                    'band': q.get('score_band_range_cd') or '—',
                    'domain': q.get('primary_class_cd_desc') or 'not listed',
                    'skill': q.get('skill_desc') or 'not listed'}
            rows.append(dict(meta, ext=ext, text=render(ext, json.loads(f.read_text()), meta)))
        rows.sort(key=lambda r: (DIFF_RANK[r['difficulty']], str(r['band']),
                                 r['domain'], r['skill'], r['ext']))
        write_tree(rows, key)

    write_index(index)
    if detail_bad:
        print('FAILED:', detail_bad, file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
