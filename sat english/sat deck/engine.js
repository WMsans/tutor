/* Shared engine for the SAT first-session diagnostics.
   Reads window.DECK (see math.deck.js / english.deck.js) and renders every slide. */

const D = window.DECK;
/* colour is difficulty, not position: the deck is ordered by question type, and inside a
   section the questions climb easy → medium → hard. */
const DCOL = {Easy:'#5cd0b3', Medium:'#f4d345', Hard:'#fc6255'};
const stage = document.getElementById('stage');
const slides = [];
let cur = -1, railEl = null, counterEl = null;

/* ---------------- text ---------------- */
function tex(s, display){
  const span = document.createElement('span');
  katex.render(s, span, { displayMode: display, throwOnError: false, strict: false });
  return span;
}
/* $…$ inline math · \$ literal dollar · [[…]] underline · **…** white emphasis */
function textNode(s){ return document.createTextNode(s.replace(/\u0001/g, '$')); }
function rich(str){
  str = str.replace(/\\\$/g, '\u0001');
  const frag = document.createDocumentFragment();
  /* [[…]] may contain the test's own editorial brackets, so the close is the first "]]" */
  const re = /\$([^$]+)\$|\[\[(.+?)\]\]|\*\*([^*]+)\*\*|_{4,}/g;
  let last = 0, m;
  while ((m = re.exec(str))){
    if (m.index > last) frag.appendChild(textNode(str.slice(last, m.index)));
    if (m[1] != null) frag.appendChild(tex(m[1], false));
    else if (m[2] != null){ const u = document.createElement('u'); u.append(rich(m[2])); frag.appendChild(u); }
    else if (m[3] != null){ const b = document.createElement('b'); b.append(rich(m[3])); frag.appendChild(b); }
    else frag.appendChild(el('span', 'blank'));
    last = re.lastIndex;
  }
  if (last < str.length) frag.appendChild(textNode(str.slice(last)));
  return frag;
}
function el(tag, cls, html){
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
function baseSlide(cls){
  const s = el('div', 'slide ' + (cls || ''));
  stage.appendChild(s); slides.push(s); return s;
}
function fit(){
  const k = Math.min(innerWidth / 1280, innerHeight / 720);
  document.documentElement.style.setProperty('--k', k);
}
/* shrink the question block until it stops overflowing its slot */
function fitSlide(s){
  const box = s.querySelector('.fitbox');
  if (!box) return;
  let fs = 1;
  box.style.setProperty('--fs', fs);
  while (fs > 0.6 && box.scrollHeight > box.clientHeight + 1){
    fs -= 0.02;
    box.style.setProperty('--fs', fs.toFixed(2));
  }
}

/* ---------------- title art ---------------- */
/* One cell per section, grouped by domain, filled up to the current one. A ladder of
   rungs would claim the deck climbs in difficulty; it does not — it climbs by type. */
function strip(active){
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 420 96');
  svg.setAttribute('width', '100%');
  const mk = (t, a)=>{ const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const n = D.sections.length, GAP = 5, DOMGAP = 14, W = 420, H = 24;
  const domains = [...new Set(D.sections.map(s=>s.domain))];
  const cw = (W - (n - 1) * GAP - (domains.length - 1) * DOMGAP) / n;
  let x = 0, prev = null;
  D.sections.forEach((sect, i)=>{
    if (prev && sect.domain !== prev) x += DOMGAP;
    prev = sect.domain;
    const on = active < 0 || i <= active;
    const r = mk('rect', { x:x.toFixed(1), y:0, width:Math.max(3, cw).toFixed(1), height:H, rx:3 });
    r.style.fill = on ? sect.color : '#2a3037';
    if (i !== active) r.style.opacity = on ? .55 : 1;
    svg.appendChild(r);
    if (i === active){
      const o = mk('rect', { x:x.toFixed(1), y:0, width:Math.max(3, cw).toFixed(1), height:H, rx:3,
        fill:'none', stroke:'#fff', 'stroke-width':1.4 });
      svg.appendChild(o);
    }
    x += cw + GAP;
  });
  const label = mk('text', { x:0, y:H + 26, fill:'#8b939c', 'font-size':13, 'letter-spacing':'.06em' });
  label.textContent = active < 0 ? n + ' sections, one per question type'
                                 : (active + 1) + ' of ' + n + ' · ' + D.sections[active].short;
  svg.appendChild(label);
  const rule = mk('path', { d:`M0 ${H + 10} H${W}`, stroke:'#22282e', fill:'none', 'stroke-width':1 });
  svg.appendChild(rule);
  return svg;
}

/* ---------------- chrome + figures ---------------- */
function dataTable(t){
  const table = el('table', 'dtable');
  const hr = el('tr');
  t.head.forEach(h => { const th = el('th'); th.append(rich(String(h))); hr.appendChild(th); });
  table.appendChild(hr);
  t.rows.forEach(row => {
    const tr = el('tr');
    row.forEach(c => { const td = el('td'); td.append(rich(String(c))); tr.appendChild(td); });
    table.appendChild(tr);
  });
  return table;
}

/* ---------------- slides ---------------- */
D.questions.forEach(q => { q.diffColor = DCOL[q.d] || '#767e87'; });

/* title */
(function(){
  const s = baseSlide('title');
  const wrap = el('div', 'title-wrap');
  const left = el('div');
  const eb = el('div', 'eyebrow in'); eb.style.setProperty('--d', .05); eb.textContent = D.eyebrow;
  eb.style.color = 'var(--t2)';
  const h = el('h1', 'in'); h.style.setProperty('--d', .15); h.innerHTML = D.headline;
  if (D.h1) h.style.fontSize = D.h1;
  const sub = el('div', 'sub in'); sub.style.setProperty('--d', .3); sub.append(rich(D.sub));
  const hint = el('div', 'hint in'); hint.style.setProperty('--d', .5);
  hint.innerHTML = '<kbd>→</kbd> to begin &nbsp;·&nbsp; <kbd>A</kbd> reveals an answer';
  left.append(eb, h, sub, hint);
  const right = el('div'); right.appendChild(strip(-1));
  wrap.append(left, right);
  s.appendChild(wrap);
})();

/* how it works */
(function(){
  const s = baseSlide('hiw');
  const left = el('div');
  const h2 = el('h2', 'in'); h2.style.setProperty('--d', .05); h2.textContent = D.howTitle;
  const list = el('div', 'rule-list');
  D.rules.forEach((r, i)=>{
    const row = el('div', 'in'); row.style.setProperty('--d', .15 + i * .12);
    const dot = el('i'); dot.style.background = r[0];
    const p = el('p');
    const strong = el('b'); strong.textContent = r[1] + ' ';
    p.append(strong, document.createTextNode(r[2]));
    row.append(dot, p); list.appendChild(row);
  });
  left.append(h2, list);

  const right = el('div', 'count in'); right.style.setProperty('--d', .35);
  right.innerHTML = '<div class="big">' + D.questions.length + '<span>questions</span></div>' +
    '<div class="fine">' + D.countFine[0] + '</div>' +
    '<div class="fine">' + D.countFine[1] + '</div>';
  s.append(left, right);
})();

/* section cards + questions */
D.sections.forEach((sect, si)=>{
  const s = baseSlide('tiercard sect');
  const wrap = el('div', 'tier-wrap');
  const left = el('div');
  const kick = el('div', 'kicker in'); kick.style.setProperty('--d', .05);
  kick.style.color = sect.color;
  const dot = el('i'); dot.style.background = sect.color;
  kick.append(dot, document.createTextNode('Section ' + sect.n + ' · ' + sect.domain));
  const h2 = el('h2', 'in'); h2.style.setProperty('--d', .16); h2.textContent = sect.name;
  const line = el('div', 'line rule'); line.style.background = sect.color; line.style.setProperty('--d', .3);
  const what = el('div', 'what in'); what.style.setProperty('--d', .36); what.append(rich(sect.what));
  const topics = el('div', 'topics in'); topics.style.setProperty('--d', .46); topics.append(rich(sect.topics));
  left.append(kick, h2, line, what, topics);
  const right = el('div');
  right.appendChild(strip(si));
  wrap.append(left, right);
  s.appendChild(wrap);

  D.questions.filter(q=>q.t === sect.n).forEach(q=>{
    const qs = baseSlide('q');
    const color = q.diffColor;

    const chrome = el('div', 'chrome');
    const chip = el('div', 'chip in'); chip.style.color = color; chip.style.setProperty('--d', .02);
    const cd = el('i'); cd.style.background = color;
    chip.append(cd, document.createTextNode(sect.short + ' — ' + (q.d || 'difficulty not published by the bank')));
    chrome.appendChild(chip);
    if (q.src){
      const src = el('div', 'src in'); src.style.setProperty('--d', .04); src.textContent = q.src;
      chrome.appendChild(src);
    }
    qs.appendChild(chrome);

    const body = el('div', 'qbody');
    const box = el('div', 'fitbox');
    if (q.pre){
      const pre = el('div', 'lead-in in'); pre.style.setProperty('--d', .04);
      pre.append(rich(q.pre));
      box.appendChild(pre);
    }
    if (q.math){
      const m = el('div', 'math wipe'); m.style.setProperty('--d', .2);
      m.appendChild(tex(q.math, true));
      box.appendChild(m);
    }
    if (q.stem){
      const stem = el('div', 'stem in'); stem.style.setProperty('--d', .08);
      q.stem.split('\n\n').forEach(par=>{
        const p = el('p');
        /* paired passages label themselves; poem lines arrive as soft breaks */
        if (/^(?:\*\*)?Text [12](?:\*\*)?$/.test(par)) p.className = 'textlab';
        else if (par.startsWith('©')) p.className = 'copy';
        par.split('\n').forEach((line, i)=>{
          if (i) p.appendChild(el('br'));
          p.append(rich(line));
        });
        stem.appendChild(p);
      });
      box.appendChild(stem);
    }
    if (q.table) box.appendChild(dataTable(q.table));
    if (q.notes){
      const n = el('div', 'notes in'); n.style.setProperty('--d', .24);
      q.notes.forEach(nt=>{
        const o = (typeof nt === 'string') ? {t: nt} : nt;
        const row = el('div');
        if (o.k){ const k = el('span', 'k'); k.textContent = o.k; row.appendChild(k); }
        row.append(rich(o.t));
        n.appendChild(row);
      });
      box.appendChild(n);
    }
    if (q.choices){
      const ch = el('div', 'choices in' + (Math.max(...q.choices.map(c=>c.length)) > 52 ? ' one' : ''));
      ch.style.setProperty('--d', .3);
      q.choices.forEach((c, i)=>{
        const row = el('div', 'choice' + ('ABCD'[i] === q.ans ? ' correct' : ''));
        const letter = el('span', 'letter'); letter.textContent = 'ABCD'[i];
        const txt = el('span'); txt.append(rich(c));
        row.append(letter, txt);
        ch.appendChild(row);
      });
      box.appendChild(ch);
    } else if (q.ans) {
      const g = el('div', 'gridin in'); g.style.setProperty('--d', .3);
      g.textContent = 'student-produced response — no choices';
      box.appendChild(g);
    }
    body.appendChild(box);

    const aw = el('div', 'answerwrap');
    const line2 = el('div', 'answerline');
    const lead = el('span', 'lead'); lead.textContent = 'answer';
    line2.appendChild(lead);
    if (q.choices && /^[A-D]$/.test(q.ans)){
      const val = el('span', 'val'); val.textContent = q.ans;
      line2.appendChild(val);
      if (q.ansNote){
        const atxt = el('span', 'atxt'); atxt.append(rich(q.ansNote));
        line2.appendChild(atxt);
      }
    } else {
      const val = el('span', 'val');
      val.appendChild(tex(q.ans, false));
      line2.appendChild(val);
      if (q.ansNote){
        const atxt = el('span', 'atxt'); atxt.append(rich(q.ansNote));
        line2.appendChild(atxt);
      }
    }
    aw.appendChild(line2);
    if (q.note){
      const note = el('div', 'note'); note.append(rich(q.note));
      aw.appendChild(note);
    }
    body.appendChild(aw);

    if (q.why){
      const why = el('div', 'why');
      body.appendChild(why);
    }
    qs.appendChild(body);

    const foot = footOf(qs, q);
    foot.querySelector('.reveal-hint').innerHTML = q.why
      ? '<kbd>A</kbd> reveal &nbsp;·&nbsp; <kbd>→</kbd> walk through'
      : 'press <kbd>A</kbd> to reveal';
    q._slide = qs;

    if (q.why && q.wrong) q._explSlide = walkthrough(sect, q);
  });
});

/* ---------------- walkthrough ---------------- */
/* A second slide per question: the board's reasoning, split into the case for the answer and the
   reason each wrong choice fails. Kept off the question slide so the passage can stay on screen
   while you think. */
function walkthrough(sect, q){
  const s = baseSlide('q expl');
  const color = q.diffColor;

  const chrome = el('div', 'chrome');
  const chip = el('div', 'chip in'); chip.style.color = color; chip.style.setProperty('--d', .02);
  const cd = el('i'); cd.style.background = color;
  chip.append(cd, document.createTextNode('Walkthrough — ' + sect.short + ' · ' + q.d.toLowerCase()));
  chrome.appendChild(chip);
  if (q.src){
    const src = el('div', 'src in'); src.style.setProperty('--d', .04); src.textContent = q.src;
    chrome.appendChild(src);
  }
  s.appendChild(chrome);

  const body = el('div', 'qbody');
  const box = el('div', 'fitbox explbox');

  const head = el('div', 'answerhead in'); head.style.setProperty('--d', .06);
  const letter = el('span', 'letterbig'); letter.textContent = q.ans;
  const chosen = el('span', 'anschoice'); chosen.append(rich(q.choices['ABCD'.indexOf(q.ans)]));
  head.append(letter, chosen);
  box.appendChild(head);

  const ask = (D.asks && D.asks[q.ask]) || null;
  if (ask){
    const row = el('div', 'askline in'); row.style.setProperty('--d', .1);
    const k = el('span', 'k'); k.textContent = 'the ask';
    const p = el('p'); p.append(rich('**' + ask.name + '** — ' + ask.line));
    row.append(k, p);
    box.appendChild(row);
  }

  const cols = el('div', 'cols in'); cols.style.setProperty('--d', .14);
  const left = el('div', 'col');
  left.appendChild(el('div', 'hd', 'why this one holds'));
  const w = el('div', 'why'); w.append(rich(q.why));
  left.appendChild(w);

  const right = el('div', 'col nots');
  right.appendChild(el('div', 'hd', 'why the other three do not'));
  q.wrong.forEach(x=>{
    const row = el('div', 'not');
    const l = el('span', 'l'); l.textContent = x.l;
    const p = el('p'); p.append(rich(x.t));
    row.append(l, p); right.appendChild(row);
  });
  cols.append(left, right);
  box.appendChild(cols);

  body.appendChild(box);
  s.appendChild(body);
  footOf(s, q);
  return s;
}

/* the rail is repeated on both slides of a question so the deck never loses its place */
function footOf(s, q){
  const foot = el('div', 'foot in'); foot.style.setProperty('--d', .4);
  const rail = el('div', 'rail' + (D.questions.length > 50 ? ' dense' : ''));
  D.questions.forEach((x, k)=>{
    const btn = el('button');
    btn.type = 'button';
    btn.title = 'Q' + (k + 1) + ' — ' + (x.skill || '') + ' · ' + (x.d || 'unpublished');
    if (k && x.t !== D.questions[k - 1].t) btn.style.marginLeft = '7px';
    btn.addEventListener('click', ()=> show(slides.indexOf(x._slide)));
    const tick = el('i');
    tick.style.background = x.diffColor;
    btn.appendChild(tick);
    rail.appendChild(btn);
  });
  const hint = el('div', 'reveal-hint');
  const right2 = el('div', 'foot-right');
  right2.append(hint, el('div', 'counter'));
  foot.append(rail, right2);
  s.appendChild(foot);
  return foot;
}

/* closing scorecard */
(function(){
  const s = baseSlide('score');
  const h2 = el('h2', 'in'); h2.style.setProperty('--d', .05); h2.textContent = D.closing.h2;
  const lede = el('div', 'lede in'); lede.style.setProperty('--d', .12); lede.append(rich(D.closing.lede));
  const rows = el('div', 'rows');
  D.closing.plan.forEach((p, i)=>{
    const row = el('div', 'in'); row.style.setProperty('--d', .2 + i * .09);
    const dot = el('i'); dot.style.background = p[0];
    const name = el('div', 'name'); name.append(rich(p[1]));
    const next = el('div', 'next'); next.append(rich(p[2]));
    row.append(dot, name, next); rows.appendChild(row);
  });
  const close = el('div', 'close in'); close.style.setProperty('--d', .8); close.append(rich(D.closing.close));
  s.append(h2, lede, rows, close);
})();

/* ---------------- navigation ---------------- */
function paintChrome(idx){
  if (railEl){
    [...railEl.querySelectorAll('i')].forEach((tick, i)=>{
      tick.className = i < idx ? 'past' : i === idx ? 'now' : '';
      tick.style.opacity = i > idx ? .3 : 1;
    });
  }
  if (counterEl) counterEl.textContent = (idx + 1) + ' / ' + D.questions.length;
}

function show(i){
  if (i < 0 || i >= slides.length) return;
  if (cur >= 0) slides[cur].classList.remove('on');
  cur = i;
  const s = slides[i];
  s.classList.remove('revealed');
  s.classList.remove('on');
  void s.offsetWidth;
  s.classList.add('on');

  const qPos = D.questions.findIndex(q=> q._slide === s || q._explSlide === s);
  railEl = qPos >= 0 ? s.querySelector('.rail') : null;
  counterEl = qPos >= 0 ? s.querySelector('.counter') : null;
  if (qPos >= 0) paintChrome(qPos);
  requestAnimationFrame(()=> fitSlide(s));
}

function next(){ show(cur + 1); }
function prev(){ show(cur - 1); }
function reveal(){
  const s = slides[cur]; if (!s) return;
  s.classList.add('revealed');
  requestAnimationFrame(()=> fitSlide(s));
}
addEventListener('keydown', e=>{
  const k = e.key;
  if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter' || k === 'j'){ e.preventDefault(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'k'){ e.preventDefault(); prev(); }
  else if (k === 'a' || k === 'A'){ e.preventDefault(); reveal(); }
  else if (k === 'f' || k === 'F'){ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  else if (k === 'Home'){ show(0); }
});
let tx = null;
stage.addEventListener('touchstart', e=>{ tx = e.touches[0].clientX; }, {passive:true});
stage.addEventListener('touchend', e=>{
  if (tx == null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
  tx = null;
}, {passive:true});
addEventListener('resize', fit); fit();

const h0 = location.hash.slice(1);
show(Math.min(Math.max(0, (parseInt(h0, 10) || 1) - 1), slides.length - 1));
if (/r$/i.test(h0)) reveal();
