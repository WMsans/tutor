#!/usr/bin/env python3
"""Generate craft.deck.js: every Craft and Structure item in the question bank, minus Words in Context.

    python3 "sat deck/craft.deck.py"      # writes craft.deck.js next to this file

Order comes from the bank's own markdown headings (`### Easy · band 1 · …`) so the sections and
chips match what College Board publishes. Text and reasoning come from `.raw/<id>.json`, the
untouched API record — it still has the underlines that the markdown drops.

Each item gets an `expl`: the board's reasoning cut into "why the answer holds" and one line per
wrong choice. Nothing is paraphrased and nothing is invented; the only editing is dropping the
boilerplate opener ("Choice B is the best answer because …") and capping length at a sentence
boundary.
"""
import html
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
BANK = HERE.parent / 'source' / 'question-bank'
RAW = BANK / '.raw'
CS = BANK / 'reading-writing' / 'craft-and-structure'
SKILLS = ('text-structure-and-purpose', 'cross-text-connections')   # words-in-context is out
OUT = HERE / 'craft.deck.js'

WHY_MAX, WRONG_MAX = 96, 58        # words; both cut at the last sentence boundary under the cap


# ---------- html → engine markup ----------
def text_of(fragment: str) -> str:
    s = fragment
    s = re.sub(r'<br\s*/?>', '\n', s)
    s = re.sub(r'<span[^>]*class="dap_copyright"[^>]*>(.*?)</span>', r'\1', s, flags=re.S)
    s = re.sub(r'<(?:span[^>]*(?:underline|Referenced Content)[^>]*|u)>(.*?)</(?:span|u)>',
               r'[[\1]]', s, flags=re.S)
    s = re.sub(r'<sup>(.*?)</sup>', r'\1', s, flags=re.S)
    s = re.sub(r'</?[a-z][a-z0-9]*(?:\s[^>]*)?>', '', s)
    s = re.sub(r'&nbsp;', ' ', s)
    s = html.unescape(s)
    s = re.sub(r'[ \t\r\n]+', ' ', s)
    return s.strip()


def paragraphs(stimulus: str):
    """Each <p> as (css class, text). Poem lines collapse into one paragraph of soft breaks."""
    out, poem = [], None
    for block in re.findall(r'<(p|blockquote)\b([^>]*)>(.*?)</\1>', stimulus, flags=re.S):
        tag, attrs, inner = block
        if tag == 'blockquote':
            lines = [text_of(p) for p in re.findall(r'<p[^>]*>(.*?)</p>', inner, flags=re.S)]
            lines = [l for l in lines if l]
            if lines:
                out.append(('poem', '\n'.join(lines)))
            continue
        txt = text_of(inner)
        if txt:
            out.append(('dap_poemexcerpt' if 'dap_poemexcerpt' in attrs else
                        'dap_copyright' if 'dap_copyright' in attrs else '', txt))
    return out


def sentence_split(s: str):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z"“(])', s)
    return [p for p in parts if p]


def clip(s: str, cap: int):
    """Under `cap` words: the opening plus as much of the close as still fits.

    The last sentence is usually the verdict ("Thus, the purpose …"), so it is worth more than a
    second sentence of evidence in the middle."""
    ss = sentence_split(s)
    n = lambda x: len(x.split())
    if len(ss) <= 1 or sum(map(n, ss)) <= cap:
        return ' '.join(ss)
    head, tail = ss[:1], []
    for sent in reversed(ss[1:]):
        if n(' '.join(head + [sent] + tail)) > cap:
            break
        tail.insert(0, sent)
    return ' '.join(head + tail)


def emphasise_quotes(s: str):
    """Reasoning quotes the passage; those quotes are the evidence, so give them weight."""
    return re.sub(r'"(?=[^"]*[A-Za-z])([^"]{4,})"', r'**\1**', s)


def reasoning(rat: str):
    """Split the official rationale into the answer's case and one line per wrong choice."""
    flat = re.sub(r'</p>\s*<p>', ' ', rat)
    flat = re.sub(r'<[^>]+>', '', flat)
    flat = re.sub(r'&nbsp;', ' ', flat)
    flat = html.unescape(flat)
    flat = re.sub(r'\s+', ' ', flat).strip()

    marks = list(re.finditer(r'Choice ([A-D]) is\s+(the best answer|incorrect)\b[.:,]?', flat))
    if not marks:
        return None
    best = None
    wrong = {}
    for k, m in enumerate(marks):
        seg = flat[m.end(): marks[k + 1].start() if k + 1 < len(marks) else len(flat)].strip()
        if m.group(2) == 'the best answer':
            best = seg
        else:
            wrong[m.group(1)] = seg
    if best is None:
        return None
    best = re.sub(r'^(?:because|since)\s+', '', best, flags=re.I).strip()
    # the opener ("it most accurately describes how the underlined phrase functions") says nothing
    # the question has not already said; the sentences after it carry the passage.
    ss = sentence_split(best)
    # "It reflects how the author …" / "Because … it presents …" name the question, not the evidence
    while len(ss) > 1 and re.match(r'^(?:it|this|these|is|based on|because)\b', ss[0], re.I):
        ss = ss[1:]
    best = ' '.join(ss)
    why = emphasise_quotes(clip(best, WHY_MAX))
    why = why[:1].upper() + why[1:] if why[:1].islower() else why
    wrong = {k: emphasise_quotes(clip(re.sub(r'^(?:because|since),?\s+', '', v, flags=re.I), WRONG_MAX))
             for k, v in wrong.items()}
    wrong = {k: (v[:1].upper() + v[1:] if v[:1].islower() else v) for k, v in wrong.items()}
    return why, wrong


# ---------- what the question is asking ----------
# One line each: the ask, then the move that answers it. Every item in this domain is one of these.
ASKS = {
    'purpose': {
        'name': 'Overall purpose',
        'line': 'What the whole text is for, not what it is about. Say it as a verb with an object — "to show how much Max wants to go" — and check that the passage could have stopped earlier if the purpose were smaller.',
    },
    'function': {
        'name': 'Function of a part',
        'line': 'The job one sentence or phrase does for the sentences around it: introduces a term, supplies the reason, concedes a limit, sets up the example. Verb first, and name what it points to.',
    },
    'structure': {
        'name': 'Overall structure',
        'line': 'The order of the moves — claim, then support; problem, then solution; old view, then new evidence. Name the sequence, not the topic. If two answers both sound structural, the narrower one is usually the passage.',
    },
    'respond': {
        'name': 'How Text 2 answers Text 1',
        'line': 'Find the exact claim in Text 1 the question points at, then the one thing in Text 2 that touches it. The answer keeps the strength of that second move: agree, qualify, or correct — never stronger than the text supports.',
    },
    'agree': {
        'name': 'What both authors would accept',
        'line': 'A statement both texts already commit to. Test each option against both texts separately; the moment one text is silent on it, it is out.',
    },
    'disagree': {
        'name': 'Where the two authors split',
        'line': 'Find the single point Text 1 asserts and Text 2 denies, then phrase the question that splits them. Anything both texts treat the same way is not the disagreement.',
    },
}
ASK_RULES = [
    (r'overall structure', 'structure'),
    (r'best (?:describes|states) the function', 'function'),
    (r'the (?:first|second|third) sentence', 'function'),
    (r'purpose', 'purpose'),
    (r'most likely agree with', 'agree'),
    (r'most likely disagree', 'disagree'),
    (r'most likely (?:respond|say|characterize)', 'respond'),
    (r'how would .* most likely', 'respond'),
]


def ask_of(stem: str, choices):
    low = stem.lower()
    for pat, kind in ASK_RULES:
        if re.search(pat, low):
            return kind
    if any(c.strip().lower().startswith('by ') for c in choices):
        return 'respond'
    return 'function'


# ---------- authored copy ----------
DECK = {
    'title': 'Craft and Structure — every published question',
    'eyebrow': 'SAT Reading & Writing — Craft and Structure',
    'headline': 'What is a sentence <em>doing</em> there?',
    'h1': '54px',
    'sub': 'All 111 published items in Text Structure and Purpose and Cross-Text Connections, '
           'none from Words in Context. Every question is followed by a walkthrough: the evidence for '
           'the right answer, and the reason each of the other three fails — College Board\'s own, '
           'cut to the sentence that does the work.',
    'howTitle': 'How to use this one.',
    'rules': [
        ['var(--t2)', 'Answer before you look.',
         'The chip gives the difficulty and the bank\'s 1–7 band. Read the ask, say your answer out loud, then press A.'],
        ['var(--t3)', 'Then take the walkthrough.',
         'The slide after every question is the reasoning: the quoted line that settles it, and one line per wrong choice. That slide is the lesson; the question is the excuse to read it.'],
        ['var(--t4)', 'Name the move, not the topic.',
         '"It introduces a term" and "it qualifies the claim" are answers. "It is about plastic" is not — it is true of every sentence in the passage.'],
    ],
    'countFine': [
        'Six sections: two skills, each at three weights. The chip on every question carries the '
        'College Board difficulty and band, so a run of Hard items is meant to be a run.',
        'Ninety items on what a text is doing, twenty-one on what two texts do to each other.',
    ],
    'closing': {
        'h2': 'Where the deck fights back.',
        'lede': 'Mark the first section where you stop being sure. That is the one to work on, not the score.',
        'plan': [
            ['#5cd0b3', 'Text structure and purpose — easy',
             'If even these cost you time, the problem is not reading. It is that you are reading for content and being asked for function. Answer in the form "it + verb + object" from the first item on.'],
            ['#f4d345', 'Text structure and purpose — medium',
             'The wrong answers here are true statements about the passage that answer a different question. Read the ask back after each option and ask which sentence it answers.'],
            ['#fc6255', 'Text structure and purpose — hard',
             'These turn on one clause. When two options both look structural, the longer, more specific one usually wins — it names the sentence it is talking about.'],
            ['#5cd0b3', 'Cross-text connections — easy',
             'One item. Read it as a warm-up: find the sentence in Text 2 that speaks to Text 1 before looking at any option.'],
            ['#f4d345', 'Cross-text connections — medium',
             'Most options overreach: they make Text 2 stronger, broader or more dismissive than it is. Prefer the answer that says only what the second author would sign.'],
            ['#fc6255', 'Cross-text connections — hard',
             'Two texts that share assumptions and split on one narrow point. Write the point of disagreement in your own words before reading the options; four of them will be about adjacent things.'],
        ],
        'close': 'The two skills in this domain are one habit: **ask what a sentence is doing before asking what it says**. Words in Context is excluded here on purpose — it is a different question, and it is already its own section in the first-class diagnostic.',
    },
    'sections': [
        {'short': 'Purpose', 'color': 'var(--t1)',
         'what': 'The text as a whole, and why someone wrote it. The right answer is a verb with an object: to show, to argue, to describe how. The wrong ones are nouns — the topic wearing a purpose\'s clothes.',
         'topics': 'Thirty items. Most of them are short excerpts from novels and plays, where the purpose is what the character wants the reader to feel.'},
        {'short': 'Purpose', 'color': 'var(--t3)',
         'what': 'Same skill, one step up: the passage now has a turn in it, and the purpose lives on the far side of that turn.',
         'topics': 'Thirty-five items. Watch for the concession — "although", "some argue", "at first" — the author\'s own view usually starts after it.'},
        {'short': 'Purpose', 'color': 'var(--t5)',
         'what': 'A purpose question where every option is defensible from one line. The answer is the one that survives the whole passage.',
         'topics': 'Twenty-five items. The commonest trap is a true detail promoted to the main point.'},
        {'short': 'Cross-text', 'color': 'var(--t1)',
         'what': 'Two short texts on one subject, and the second author\'s answer to the first.',
         'topics': 'A single easy item, included so the difficulty scale is complete rather than convenient.'},
        {'short': 'Cross-text', 'color': 'var(--t3)',
         'what': 'Where the second text moves on the first: agrees with the finding and disputes the explanation, or the reverse. The answer keeps both halves.',
         'topics': 'Eleven items. Options that make one author sound dismissive are almost always wrong.'},
        {'short': 'Cross-text', 'color': 'var(--t5)',
         'what': 'Two specialists, one dataset, different readings of it. The question asks for the exact point of disagreement, not the general topic.',
         'topics': 'Nine items. Underlined claims matter: the question is about that sentence, not the whole of Text 1.'},
    ],
}


def js(v):
    return json.dumps(v, ensure_ascii=False)


def main():
    raw = {}
    for p in RAW.glob('*.json'):
        raw[p.stem] = json.loads(p.read_text())

    order = []            # (skill, difficulty, band, id) in the bank's published order
    for skill in SKILLS:
        seen = []
        for level in ('easy', 'medium', 'hard'):
            diff = band = None
            for line in (CS / skill / f'{level}.md').read_text().splitlines():
                m = re.match(r'### (\w[\w ]*) · band (\d+) · ', line)
                if m:
                    diff, band = m.group(1), int(m.group(2))
                m = re.match(r'`([0-9a-f-]{36})`$', line)
                if m:
                    seen.append((skill, diff, band, m.group(1)))
        order += seen

    questions, skipped = [], []
    for skill, diff, band, item_id in order:
        rec = raw[item_id]
        paras = paragraphs(rec['stimulus'])
        pre, body = None, []
        if paras and re.match(r'The following text\b', paras[0][1]):
            pre = paras.pop(0)[1]
        copy_par = [t for c, t in paras if t.startswith('©')]
        body = [t for c, t in paras if not t.startswith('©')]
        stem = rec['stem']
        stem = re.sub(r'</p>\s*<p>', '\n\n', stem)
        stem = re.sub(r'</?p>', '', stem)
        stem = text_of(stem)
        choices = [text_of(c['content']) for c in rec['answerOptions']]
        ans = rec['correct_answer'][0]
        reas = reasoning(rec['rationale'])
        if not reas or len(choices) != 4 or ans not in 'ABCD':
            skipped.append(item_id)
            continue
        why, wrong = reas
        missing = [l for l in 'ABCD' if l != ans and l not in wrong]
        if missing:
            skipped.append(item_id)
            continue
        kind = ask_of(stem, choices)
        q = {
            'd': diff, 'band': band,
            'skill': 'Text Structure and Purpose' if skill.startswith('text') else 'Cross-Text Connections',
            'qb': item_id,
            'src': 'question bank · ' + item_id,
            'stem': '\n\n'.join(body + copy_par + [stem]),
            'choices': choices, 'ans': ans,
            'ask': kind,
            'why': why,
            'wrong': [{'l': l, 't': wrong[l]} for l in 'ABCD' if l != ans],
        }
        if pre:
            q['pre'] = pre
        questions.append(q)

    # sections: one per skill × difficulty, in bank order, each internally easy → hard already
    sections, idx = [], {}
    for q in questions:
        key = (q['skill'], q['d'])
        if key not in idx:
            meta = DECK['sections'][len(sections)]
            idx[key] = len(sections) + 1
            sections.append({'n': len(sections) + 1, 'domain': 'Craft and Structure',
                             'name': q['skill'] + ' — ' + q['d'].lower(),
                             'short': meta['short'],
                             'color': meta['color'], 'what': meta['what'], 'topics': meta['topics']})
        q['t'] = idx[key]

    for q in questions:
        q['order'] = ['t', 'd', 'band', 'skill', 'qb', 'src', 'ask', 'pre', 'stem', 'choices', 'ans',
                      'why', 'wrong']
    lines = []
    for q in questions:
        parts = []
        for k in q['order']:
            if k in q:
                parts.append(f'    {k}:{js(q[k])}')
        lines.append('  {\n' + ',\n'.join(parts) + ' },')

    head = ['window.DECK = {',
            f"  title: {js(DECK['title'])},",
            f"  eyebrow: {js(DECK['eyebrow'])},",
            f"  headline: {js(DECK['headline'])},",
            f"  h1: {js(DECK['h1'])},",
            f"  sub: {js(DECK['sub'])},",
            f"  howTitle: {js(DECK['howTitle'])},",
            "  countFine: [" + ', '.join(js(x) for x in DECK['countFine']) + '],',
            "  rules: [" + ', '.join('[' + ', '.join(js(y) for y in r) + ']' for r in DECK['rules']) + '],',
            '  asks: ' + js(ASKS) + ',',
            '  sections: [']
    for s in sections:
        head.append('    {' + ', '.join(f'{k}:{js(v)}' for k, v in s.items()) + '},')
    head += ['  ],', '  questions: [']
    tail = ['  ],',
            '  closing: {',
            f"    h2: {js(DECK['closing']['h2'])}, lede: {js(DECK['closing']['lede'])},",
            '    plan: [' + ', '.join('[' + ', '.join(js(y) for y in p) + ']' for p in DECK['closing']['plan']) + '],',
            '    close: ' + js(DECK['closing']['close']) + ' },' ,
            '};', '']
    OUT.write_text('\n'.join(head + lines + tail))

    by = {}
    for q in questions:
        by[(q['skill'], q['d'])] = by.get((q['skill'], q['d']), 0) + 1
    print(f'{len(questions)} questions → {OUT.name} ({OUT.stat().st_size // 1024} KB)')
    for s in sections:
        key = (s['name'].rsplit(' — ', 1)[0], s['name'].rsplit(' — ', 1)[1].capitalize())
        print(f"  {s['n']}. {s['name']}: {by[key]}")
    if skipped:
        print('skipped (no usable reasoning):', len(skipped), skipped)
    if len(questions) != len(order):
        sys.exit(1)


if __name__ == '__main__':
    main()
