/* Shared engine for the SAT first-session diagnostics.
   Reads window.DECK (see math.deck.js / english.deck.js) and renders every slide. */

const D = window.DECK;
const TCOL = ['#5cd0b3', '#58c4dd', '#f4d345', '#b07fd0', '#fc6255'];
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
  const re = /\$([^$]+)\$|\[\[([^\]]+)\]\]|\*\*([^*]+)\*\*|_{4,}/g;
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
function ladder(active){
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 420 300');
  svg.setAttribute('width', '100%');
  const mk = (t, a)=>{ const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const x0 = 46, y0 = 252, w = 66, h = 42;
  svg.appendChild(mk('path', { d:`M${x0} ${y0+6} V18`, stroke:'#59616a', fill:'none', 'stroke-width':1.4 }));
  svg.appendChild(mk('path', { d:`M${x0-6} ${y0} H408`, stroke:'#59616a', fill:'none', 'stroke-width':1.4 }));
  const yl = mk('text', { x:8, y:28, fill:'#8b939c', 'font-size':12 }); yl.textContent = 'harder'; svg.appendChild(yl);
  const xl = mk('text', { x:348, y:y0+20, fill:'#8b939c', 'font-size':12 }); xl.textContent = 'later'; svg.appendChild(xl);

  for (let i = 0; i < 5; i++){
    const x = x0 + w * i, y = y0 - h * i;
    const on = !active || active === i + 1;
    const tread = mk('path', {
      d:`M${x} ${y} H${x+w}`, stroke:TCOL[i], fill:'none', 'stroke-width':2.6, 'stroke-linecap':'round',
      'stroke-dasharray':140, 'stroke-dashoffset':140,
    });
    tread.style.animation = 'draw .55s var(--ease) forwards';
    tread.style.animationDelay = (0.3 + i * 0.16).toFixed(2) + 's';
    tread.style.opacity = on ? 1 : .22;
    svg.appendChild(tread);
    if (i < 4){
      const up = mk('path', { d:`M${x+w} ${y} V${y-h}`, stroke:TCOL[i], fill:'none', 'stroke-width':1.8,
        'stroke-dasharray':140, 'stroke-dashoffset':140 });
      up.style.animation = 'draw .55s var(--ease) forwards';
      up.style.animationDelay = (0.4 + i * 0.16).toFixed(2) + 's';
      up.style.opacity = on ? .5 : .12;
      svg.appendChild(up);
    }
    const lab = mk('text', { x:x + 5, y:y - 8, fill:TCOL[i], 'font-size':12 });
    lab.textContent = i + 1;
    lab.style.opacity = 0;
    lab.style.animation = 'in .5s var(--ease) forwards';
    lab.style.animationDelay = (0.65 + i * 0.16).toFixed(2) + 's';
    svg.appendChild(lab);
  }
  const stop = (active || 5) - 1;
  const dot = mk('circle', { cx:x0 + w * stop + w / 2, cy:y0 - h * stop - 4, r:5, fill:TCOL[stop] });
  dot.style.opacity = 0;
  dot.style.animation = 'pop .5s var(--ease) forwards';
  dot.style.animationDelay = '1.5s';
  svg.appendChild(dot);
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
D.questions.forEach(q => { q.tierColor = D.tiers[q.t - 1].color; });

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
  const right = el('div'); right.appendChild(ladder(0));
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

/* tier cards + questions */
D.tiers.forEach(tier=>{
  const s = baseSlide('tiercard');
  const wrap = el('div', 'tier-wrap');
  const left = el('div');
  const kick = el('div', 'kicker in'); kick.style.setProperty('--d', .05);
  kick.style.color = tier.color;
  const dot = el('i'); dot.style.background = tier.color;
  kick.append(dot, document.createTextNode('Tier ' + tier.n));
  const h2 = el('h2', 'in'); h2.style.setProperty('--d', .16); h2.textContent = tier.name;
  const line = el('div', 'line rule'); line.style.background = tier.color; line.style.setProperty('--d', .3);
  const what = el('div', 'what in'); what.style.setProperty('--d', .36); what.append(rich(tier.what));
  const topics = el('div', 'topics in'); topics.style.setProperty('--d', .46); topics.append(rich(tier.topics));
  left.append(kick, h2, line, what, topics);
  const right = el('div');
  right.appendChild(ladder(tier.n));
  wrap.append(left, right);
  s.appendChild(wrap);

  D.questions.filter(q=>q.t === tier.n).forEach(q=>{
    const qs = baseSlide('q');
    const color = tier.color;

    const chrome = el('div', 'chrome');
    const chip = el('div', 'chip in'); chip.style.color = color; chip.style.setProperty('--d', .02);
    const cd = el('i'); cd.style.background = color;
    chip.append(cd, document.createTextNode('Tier ' + tier.n + ' — ' + tier.short +
      (q.tag ? '' : '')));
    if (q.tag){
      const tn = el('span', 'tagname'); tn.textContent = ' · ' + q.tag;
      chip.append(tn);
    }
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
        const p = el('p'); p.append(rich(par)); stem.appendChild(p);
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

    const foot = el('div', 'foot in'); foot.style.setProperty('--d', .4);
    const rail = el('div', 'rail');
    D.questions.forEach((x, k)=>{
      const btn = el('button');
      btn.type = 'button';
      btn.title = 'Q' + (k + 1) + ' — tier ' + x.t;
      if (k && x.t !== D.questions[k - 1].t) btn.style.marginLeft = '7px';
      btn.addEventListener('click', ()=> show(slides.indexOf(x._slide)));
      const tick = el('i');
      tick.style.background = x.tierColor;
      btn.appendChild(tick);
      rail.appendChild(btn);
    });
    const hint = el('div', 'reveal-hint'); hint.innerHTML = 'press <kbd>A</kbd> to reveal';
    const right2 = el('div', 'foot-right');
    right2.append(hint, el('div', 'counter'));
    foot.append(rail, right2);
    qs.appendChild(foot);
    q._slide = qs;
  });
});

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

  const qPos = D.questions.findIndex(q=> q._slide === s);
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
