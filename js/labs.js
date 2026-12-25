/* Labs (1.1): practice drills and the conceptualization studio.
   Content lives in data/labs.js (window.CBB_LABS). Called once from js/app.js, after js/study.js.
   Progress is stored under lab:st (id -> [right, wrong]) and lab:miss (id -> 1); the blank studio under studio:<kind>. */
window.CBB_LABS_INIT = function (app) {
  'use strict';
  var D = window.CBB_LABS; if (!D) return null;
  var store = app.store, esc = app.esc, icon = app.icon, crumb = app.crumb, main = app.main, shuffle = app.shuffle;
  var VIEWS = app.VIEWS, AFTER = app.AFTER, TITLES = app.TITLES;
  var BOOK = window.CBB_BOOK || { chapters: [] };
  app.ICONS.flask = '<path d="M9.5 3.5h5M10.5 3.5V9l-5.4 9.3a1.5 1.5 0 0 0 1.3 2.2h11.2a1.5 1.5 0 0 0 1.3-2.2L13.5 9V3.5M8 14.5h8"/>';

  /* ---------- helpers ---------- */
  function fmt(s) { return esc(s == null ? '' : s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function plain(s) { return String(s == null ? '' : s).replace(/\*\*/g, ''); }
  function pg(p) { return p ? ' <span class="pg">' + (/[–-]/.test(String(p)) ? 'pp.' : 'p.') + '&nbsp;' + esc(p) + '</span>' : ''; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function page(inner) { return '<div class="wrap page page--col">' + inner + '</div>'; }
  function head(title, sub, back) { return (back ? crumb(back[0], back[1]) : '') + '<header class="page__head"><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</header>'; }
  function find(sel, root) { return (root || document).querySelector(sel); }
  function chFor(p) { var n = 0; BOOK.chapters.forEach(function (c) { if (c.page <= Number(p)) n = c.n; }); return n; }
  function meter(p) { return '<div class="meter__bar"><span style="width:' + Math.max(0, Math.min(100, p)) + '%"></span></div>'; }
  function st() { return store.get('lab:st', null) || {}; }
  function missMap() { return store.get('lab:miss', null) || {}; }
  function record(id, ok) {
    var s = st(), v = s[id] || [0, 0]; v[ok ? 0 : 1]++; s[id] = v; store.set('lab:st', s);
    var m = missMap(); if (ok) delete m[id]; else m[id] = 1; store.set('lab:miss', m);
  }
  function rightCount(items) { var s = st(), n = 0; items.forEach(function (it) { if (s[it.id] && s[it.id][0] > 0) n++; }); return n; }

  var LABS = D.labs || [], STUDIO = D.studio || { slots: {}, cases: [] }, ALL = [];
  LABS.forEach(function (lab) { lab.drills.forEach(function (d) { d.items.forEach(function (it) { it.ch = chFor(it.page); it._d = d; it._lab = lab; ALL.push(it); }); }); });
  function labOf(id) { for (var i = 0; i < LABS.length; i++) if (LABS[i].id === id) return LABS[i]; return null; }
  function drillOf(lab, id) { for (var i = 0; lab && i < lab.drills.length; i++) if (lab.drills[i].id === id) return lab.drills[i]; return null; }
  function caseOf(id) { for (var i = 0; i < STUDIO.cases.length; i++) if (STUDIO.cases[i].id === id) return STUDIO.cases[i]; return null; }
  function missed() { var m = missMap(); return ALL.filter(function (it) { return m[it.id]; }); }
  function total() { var n = ALL.length; STUDIO.cases.forEach(function (c) { n += c.pieces.length; }); return n; }
  function totalRight() { var n = rightCount(ALL); STUDIO.cases.forEach(function (c) { n += rightCount(c.pieces); }); return n; }

  /* ---------- hub ---------- */
  TITLES.labs = function (a, b) {
    if (a === 'studio') { var c = caseOf(b); return c ? c.title : b === 'blank' ? 'Blank diagram' : 'Conceptualization studio'; }
    var lab = labOf(a), d = drillOf(lab, b); return d ? d.title : lab ? lab.title : 'Labs';
  };
  function drillRow(lab, d) {
    var r = rightCount(d.items), n = d.items.length;
    return '<a class="row row--sm" href="#/labs/' + lab.id + '/' + d.id + '"><span class="row__n">' + icon(d.icon || 'flask') + '</span><span><h3>' + esc(d.title) + '</h3><p class="row__meta">' + esc(d.sub) + '</p><p class="row__meta">' + r + ' of ' + n + ' right</p>' + meter(pct(r, n)) + '</span></a>';
  }
  function hub() {
    var m = missed().length;
    return page(head('Labs', 'Short practice rounds on the skills the book asks you to rehearse. Every answer is explained, with the book page.') +
      '<p class="lab-sum" id="lab-sum">' + totalRight() + ' of ' + total() + ' items right so far' + (m ? ' · <a href="#/labs/missed">' + m + ' to try again</a>' : '') + '</p>' +
      LABS.map(function (lab) {
        return '<section class="lab" id="lab-' + lab.id + '"><h2>' + esc(lab.title) + '</h2><p class="muted">' + esc(lab.sub) + '</p><div class="stack">' + lab.drills.map(function (d) { return drillRow(lab, d); }).join('') + '</div></section>';
      }).join('') +
      '<section class="lab" id="lab-studio"><h2>Conceptualization studio</h2><p class="muted">Build a case from its pieces, the way Chapter 3 lays it out.</p><div class="stack">' +
      '<a class="row row--sm" href="#/labs/studio"><span class="row__n">' + icon('list') + '</span><span><h3>Build a case</h3><p class="row__meta">Abe and two practice clients, problem-based and strengths-based</p><p class="row__meta">' + STUDIO.cases.length + ' cases</p></span></a>' +
      '<a class="row row--sm" href="#/labs/studio/blank"><span class="row__n">' + icon('news') + '</span><span><h3>Blank diagram</h3><p class="row__meta">Practise on your own. Saved only on this device.</p></span></a></div></section>' +
      '<p class="muted">Practice items are written for this app from the book’s teaching. The clients in them are made up, except Abe and Maria, who are the book’s.</p>');
  }

  /* ---------- drill engine ---------- */
  var L = null;
  function pickRound(items, n) {
    var s = st(), ok = function (it) { return s[it.id] && s[it.id][0] > 0; };
    return shuffle(shuffle(items.filter(function (it) { return !ok(it); })).concat(shuffle(items.filter(ok))).slice(0, n));
  }
  function start(items, cfg) {
    L = { cfg: cfg, i: 0, right: 0, picked: null, queue: items.map(function (it) {
      var idx = it.options.map(function (x, i) { return i; });
      return { it: it, order: it._d.fixed ? idx : shuffle(idx) };
    }) };
  }
  function accepts(it, oi) { return oi === it.answer || (it.accept || []).indexOf(oi) > -1; }
  function ctxHTML(c) {
    if (!c) return '';
    return '<div class="lab-ctx">' + String(c).split('\n').filter(Boolean).map(function (ln) {
      var m = ln.match(/^([^:]{2,14}):\s*(.*)$/); return '<p>' + (m ? '<strong>' + esc(m[1]) + ':</strong> ' + fmt(m[2]) : fmt(ln)) + '</p>';
    }).join('') + '</div>';
  }
  function paint() {
    var bx = document.getElementById('lab'); if (!bx || !L) return;
    var n = L.queue.length;
    if (!n) { bx.innerHTML = '<div class="empty"><h2>Nothing to try again</h2><p>Items you miss in a lab wait here until you get them right.</p><p><a class="btn btn--solid" href="#/labs">All labs</a></p></div>'; return; }
    if (L.i >= n) { bx.innerHTML = '<div class="result-card" role="status"><h2>' + L.right + ' of ' + n + ' right (' + pct(L.right, n) + '%)</h2>' + L.cfg.done() + '</div>'; return; }
    var cur = L.queue[L.i], it = cur.it, d = it._d, shown = L.picked !== null, keys = 'ABCDE';
    bx.innerHTML = '<div class="tally"><span>' + (L.i + 1) + ' / ' + n + '</span><div class="tally__bar"><span class="tally__known" style="width:' + pct(L.i, n) + '%"></span></div></div>' +
      '<div class="q-card"><p class="q-card__tag">' + esc(d.title) + '</p>' + ctxHTML(it.ctx) + '<p class="q-card__q">' + fmt(it.q) + '</p>' +
      '<div class="opts' + (d.fixed ? ' opts--grid' : '') + '">' + cur.order.map(function (oi, pos) {
        var ok = accepts(it, oi), cls = '', extra = '';
        if (shown) {
          cls = ok ? ' is-correct' : oi === L.picked ? ' is-wrong' : '';
          if (ok && oi !== it.answer) extra = '<small class="opt__no">This also fits.</small>';
          else if (!ok && it.whyNot && it.whyNot[oi] && (!d.fixed || oi === L.picked)) extra = '<small class="opt__no">' + fmt(it.whyNot[oi]) + '</small>';
        }
        return '<button type="button" class="opt' + cls + '" data-lab="pick" data-o="' + oi + '"' + (shown ? ' disabled' : '') + '><span class="opt__k">' + keys.charAt(pos) + '</span><span>' + fmt(it.options[oi]) + extra + '</span></button>';
      }).join('') + '</div>' + (shown ? whyHTML(it) : '') + '</div>' +
      (shown ? '<p class="actions"><button type="button" class="btn btn--solid" data-lab="next">' + (L.i + 1 >= n ? 'See result' : 'Next') + '</button></p>' : '');
    if (shown) { var w = find('.why', bx), nb = find('[data-lab="next"]', bx); if (nb) nb.focus({ preventScroll: true }); if (w && w.getBoundingClientRect().bottom > window.innerHeight - 90) w.scrollIntoView({ block: 'center' }); }
  }
  function whyHTML(it) {
    var ok = accepts(it, L.picked), also = ok && L.picked !== it.answer;
    return '<div class="why" role="status"><p class="verdict ' + (ok ? 'is-right">' + (also ? 'That fits too' : 'Correct') : 'is-wrong">Not quite') + '</p><p>' + fmt(it.why) + pg(it.page) + '</p>' +
      (it.ch ? '<p class="why__go"><a href="#/c/' + it.ch + '">Open Chapter ' + it.ch + ' in the guide</a></p>' : '') + '</div>';
  }
  function pick(oi) {
    if (!L || L.i >= L.queue.length || L.picked !== null) return;
    var it = L.queue[L.i].it, ok = accepts(it, oi);
    L.picked = oi; if (ok) L.right++;
    record(it.id, ok); paint();
  }
  function next() {
    if (!L || L.picked === null) return;
    L.i++; L.picked = null; paint(); window.scrollTo(0, 0);
    var f = find('.opt, .result-card a', main); if (f) f.focus({ preventScroll: true });
  }
  function drillView(lab, d) {
    var items = d.ordered ? d.items.slice() : pickRound(d.items, 10), here = '#/labs/' + lab.id + '/' + d.id;
    start(items, { done: function () {
      var m = missed().length;
      return '<p>' + rightCount(d.items) + ' of ' + d.items.length + ' items in this drill answered right so far.</p><p class="actions"><a class="btn btn--solid" href="' + here + '" data-lab="again">' + (d.ordered ? 'Go again' : 'New round') + '</a> ' + (m ? '<a class="btn" href="#/labs/missed">Try again (' + m + ')</a> ' : '') + '<a class="btn" href="#/labs">All labs</a></p>';
    } });
    return page(head(d.title, d.how || d.sub, ['#/labs', 'Labs']) + (d.note ? '<div class="callout callout--key"><p>' + fmt(d.note) + pg(d.notePage) + '</p></div>' : '') + '<div id="lab"></div>');
  }
  function missedView() {
    start(shuffle(missed()).slice(0, 10), { done: function () {
      var m = missed().length;
      return '<p>' + (m ? m + (m === 1 ? ' item' : ' items') + ' still to get right.' : 'Nothing left to try again.') + '</p><p class="actions">' + (m ? '<a class="btn btn--solid" href="#/labs/missed" data-lab="again">Go again</a> ' : '') + '<a class="btn" href="#/labs">All labs</a></p>';
    } });
    return page(head('Try again', 'Lab items you missed. An item leaves when you answer it right.', ['#/labs', 'Labs']) + '<div id="lab"></div>');
  }

  /* ---------- conceptualization studio ---------- */
  var S = null, CHAIN = ['situation', 'thought', 'meaning', 'emotion', 'behaviour'];
  function slots(kind) { return STUDIO.slots[kind] || []; }
  function slotOf(kind, id) { var a = slots(kind); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function entry(p) { return '<li>' + fmt(p.text) + (p.guess ? ' <span class="cc__q" title="Your guess, still to check with the client">?</span>' : '') + '</li>'; }
  function diagram(c, pieces, showEmpty) {
    var top = slots(c.kind).filter(function (s) { return CHAIN.indexOf(s.id) < 0; }), chain = slots(c.kind).filter(function (s) { return CHAIN.indexOf(s.id) > -1; });
    var sits = []; c.pieces.forEach(function (p) { if (p.sit && sits.indexOf(p.sit) < 0) sits.push(p.sit); }); sits.sort();
    function box(s, list) { return list.length || showEmpty ? '<div class="cc__box' + (list.length ? '' : ' is-empty') + '"><p class="cc__lab">' + esc(s.label) + '</p>' + (list.length ? '<ul>' + list.map(entry).join('') + '</ul>' : '<p class="cc__wait">Not placed yet</p>') + '</div>' : ''; }
    return '<div class="cc" aria-label="The case so far">' + top.map(function (s) { return box(s, pieces.filter(function (p) { return p.slot === s.id; })); }).join('') +
      '<div class="cc__sits">' + sits.map(function (n) {
        var mine = pieces.filter(function (p) { return p.sit === n; });
        return mine.length || showEmpty ? '<div class="cc__sit"><p class="cc__n">Situation ' + n + '</p>' + chain.map(function (s) { return box(s, mine.filter(function (p) { return p.slot === s.id; })); }).join('') + '</div>' : '';
      }).join('') + '</div></div>';
  }
  function studioList() {
    S = null;
    return page(head('Conceptualization studio', 'Each case comes as shuffled pieces. Put every piece in its box, and mark your own guesses with a “?”.', ['#/labs', 'Labs']) +
      '<div class="callout callout--key"><p>A diagram rests on what the client actually said. Treat anything you inferred as tentative, and check it with the client later.' + pg('50–52') + '</p></div>' +
      '<div class="stack">' + STUDIO.cases.map(function (c) {
        var r = rightCount(c.pieces), n = c.pieces.length;
        return '<a class="row row--sm" href="#/labs/studio/' + c.id + '"><span class="row__n">' + icon(c.kind === 'strengths' ? 'star' : 'list') + '</span><span><h3>' + esc(c.title) + '</h3><p class="row__meta">' + esc(c.sub) + '</p><p class="row__meta">' + r + ' of ' + n + ' pieces right</p>' + meter(pct(r, n)) + '</span></a>';
      }).join('') + '<a class="row row--sm" href="#/labs/studio/blank"><span class="row__n">' + icon('news') + '</span><span><h3>Blank diagram</h3><p class="row__meta">Practise on your own. Saved only on this device.</p></span></a></div>' + credit());
  }
  function credit() { return '<p class="muted">The layout here is this app’s own. The Beck Institute’s diagrams and worksheets are at <a href="' + esc(BOOK.resources || 'https://beckinstitute.org/CBTresources') + '" target="_blank" rel="noopener">beckinstitute.org/CBTresources</a>.</p>'; }
  function studioStart(c) { S = { c: c, queue: shuffle(c.pieces.slice()), i: 0, slot: null, mark: null, right: 0, placed: [] }; }
  function studioPaint() {
    var bx = document.getElementById('studio'); if (!bx || !S) return;
    var c = S.c, n = S.queue.length;
    if (S.i >= n) {
      bx.innerHTML = '<div class="result-card" role="status"><h2>' + S.right + ' of ' + n + ' pieces right (' + pct(S.right, n) + '%)</h2><p>' + fmt(c.after || 'Go on refining a diagram for as long as you see the client. It is not finished until treatment ends.') + pg(c.afterPage || 52) + '</p>' +
        '<p class="actions"><a class="btn btn--solid" href="#/labs/studio/' + c.id + '" data-lab="again">Build it again</a> <a class="btn" href="#/labs/studio">All cases</a></p></div><h2>' + esc(c.title) + '</h2>' + diagram(c, c.pieces, true) + credit();
      return;
    }
    var p = S.queue[S.i], needMark = !!p.src, slotDone = S.slot !== null, done = slotDone && (!needMark || S.mark !== null), okSlot = S.slot === p.slot;
    var html = '<div class="tally"><span>' + (S.i + 1) + ' / ' + n + '</span><div class="tally__bar"><span class="tally__known" style="width:' + pct(S.i, n) + '%"></span></div></div>' +
      '<div class="q-card"><p class="q-card__tag">Piece ' + (S.i + 1) + ' of ' + n + '</p><p class="q-card__q">' + fmt(p.text) + '</p>' + (p.src ? '<p class="piece__src">' + fmt(p.src) + '</p>' : '') +
      '<p class="lab-ask">Which box does it go in?</p><div class="opts opts--grid">' + slots(c.kind).map(function (s) {
        var cls = slotDone ? (s.id === p.slot ? ' is-correct' : s.id === S.slot ? ' is-wrong' : '') : '';
        return '<button type="button" class="opt' + cls + '" data-lab="slot" data-s="' + s.id + '"' + (slotDone ? ' disabled' : '') + '><span>' + esc(s.label) + '</span></button>';
      }).join('') + '</div>';
    if (slotDone && needMark) {
      html += '<p class="lab-ask">Does it need a “?” for now?</p><div class="opts opts--grid">' + [[0, 'No, the client said it'], [1, 'Yes, it is my guess']].map(function (x) {
        var want = p.guess ? 1 : 0, cls = S.mark !== null ? (x[0] === want ? ' is-correct' : x[0] === S.mark ? ' is-wrong' : '') : '';
        return '<button type="button" class="opt' + cls + '" data-lab="mark" data-m="' + x[0] + '"' + (S.mark !== null ? ' disabled' : '') + '><span>' + x[1] + '</span></button>';
      }).join('') + '</div>';
    }
    if (done) {
      var okAll = okSlot && (!needMark || S.mark === (p.guess ? 1 : 0));
      html += '<div class="why" role="status"><p class="verdict ' + (okAll ? 'is-right">Correct' : 'is-wrong">Not quite') + '</p><p>' + fmt(p.why) + pg(p.page) + '</p></div>';
    }
    html += '</div>' + (done ? '<p class="actions"><button type="button" class="btn btn--solid" data-lab="snext">' + (S.i + 1 >= n ? 'See the whole case' : 'Next piece') + '</button></p>' : '') +
      (S.placed.length ? '<h2 class="cc__h">The case so far</h2>' + diagram(c, S.placed, false) : '');
    bx.innerHTML = html;
    if (done) { var nb = find('[data-lab="snext"]', bx); if (nb) nb.focus({ preventScroll: true }); }
  }
  function studioAnswer() {   // called when a piece is fully answered
    var p = S.queue[S.i], ok = S.slot === p.slot && (!p.src || S.mark === (p.guess ? 1 : 0));
    if (ok) S.right++; record(p.id, ok); S.placed.push(p);
  }
  function caseView(c) {
    studioStart(c);
    return page(head(c.title, c.sub, ['#/labs/studio', 'Studio']) + '<div class="card vign lab-intro"><p class="card__k">' + esc(c.who) + '</p>' + String(c.intro).split('\n').map(function (x) { return '<p>' + fmt(x) + '</p>'; }).join('') + (c.page ? '<p class="muted">' + esc(c.source || '') + pg(c.page) + '</p>' : '') + '</div><div id="studio"></div>');
  }

  /* blank diagram: the reader's own practice, kept in this browser only */
  function blankKind() { return store.get('studio:kind', '') === 'strengths' ? 'strengths' : 'problem'; }
  function blankData(kind) { var d = store.get('studio:' + kind, null) || {}; return { f: d.f || {}, q: d.q || {} }; }
  function field(kind, key, s, d, rows) {
    return '<div class="bf"><label class="bf__l" for="bf-' + key + '">' + esc(s.label) + '</label><p class="bf__ask">' + esc(s.ask || '') + '</p><div class="bf__row"><textarea class="field" id="bf-' + key + '" rows="' + rows + '" data-bf="' + key + '">' + esc(d.f[key] || '') + '</textarea>' +
      '<button type="button" class="qm" data-lab="qm" data-k="' + key + '" aria-pressed="' + !!d.q[key] + '" aria-label="Mark ' + esc(s.label) + ' as my guess" title="Mark as my guess">?</button></div></div>';
  }
  function blankView() {
    S = null;
    var kind = blankKind(), d = blankData(kind), top = slots(kind).filter(function (s) { return CHAIN.indexOf(s.id) < 0; }), chain = slots(kind).filter(function (s) { return CHAIN.indexOf(s.id) > -1; });
    return page(head('Blank diagram', 'Fill in a conceptualization for practice. Tap “?” beside anything you have inferred but not yet checked.', ['#/labs/studio', 'Studio']) +
      '<div class="callout callout--caution"><p class="callout__title">No patient identifiers</p><p>Do not type names, dates, addresses, hospital numbers or anything else that could identify a real person. What you type stays in this browser on this device. It is also included if you export a backup file.</p></div>' +
      '<div class="seg" role="radiogroup" aria-label="Kind of diagram">' + [['problem', 'Problem-based'], ['strengths', 'Strengths-based']].map(function (o) { return '<label><input type="radio" name="blankKind" value="' + o[0] + '"' + (o[0] === kind ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div>' +
      '<div class="blank" id="blank">' + top.map(function (s) { return field(kind, s.id, s, d, 3); }).join('') +
      '<div class="cc__sits">' + [1, 2, 3].map(function (n) { return '<div class="cc__sit"><p class="cc__n">Situation ' + n + '</p>' + chain.map(function (s) { return field(kind, s.id + n, s, d, 2); }).join('') + '</div>'; }).join('') + '</div></div>' +
      '<p class="actions"><span class="muted" id="blank-status" role="status">Saved on this device as you type.</span> <button type="button" class="btn" data-lab="blank-clear">Clear this diagram</button></p>' + credit());
  }
  function blankSave() {
    var kind = blankKind(), d = { f: {}, q: {} };
    Array.prototype.forEach.call(main.querySelectorAll('[data-bf]'), function (t) { if (t.value.trim()) d.f[t.getAttribute('data-bf')] = t.value; });
    Array.prototype.forEach.call(main.querySelectorAll('.qm[aria-pressed="true"]'), function (b) { d.q[b.getAttribute('data-k')] = 1; });
    store.set('studio:' + kind, d);
  }

  /* ---------- routes ---------- */
  VIEWS.labs = function (a, b) {
    L = null; S = null;
    if (!a) return hub();
    if (a === 'missed') return missedView();
    if (a === 'studio') { if (!b) return studioList(); if (b === 'blank') return blankView(); var c = caseOf(b); return c ? caseView(c) : app.missingView(); }
    var lab = labOf(a), d = drillOf(lab, b);
    if (lab && !b) return hub();
    return d ? drillView(lab, d) : app.missingView();
  };
  AFTER.labs = function (a, b) {
    paint(); studioPaint();
    if (a && !b && labOf(a)) { var el = document.getElementById('lab-' + a); if (el) window.requestAnimationFrame(function () { el.scrollIntoView(); }); }
  };

  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-lab]') : null; if (!b) return;
    var act = b.getAttribute('data-lab');
    if (act === 'pick') pick(Number(b.getAttribute('data-o')));
    else if (act === 'next') next();
    else if (act === 'again') { if (location.hash === b.getAttribute('href')) { e.preventDefault(); app.route(); } }
    else if (act === 'slot' && S && S.slot === null) { S.slot = b.getAttribute('data-s'); if (!S.queue[S.i].src) studioAnswer(); studioPaint(); }
    else if (act === 'mark' && S && S.slot !== null && S.mark === null) { S.mark = Number(b.getAttribute('data-m')); studioAnswer(); studioPaint(); }
    else if (act === 'snext' && S) { S.i++; S.slot = null; S.mark = null; studioPaint(); window.scrollTo(0, 0); var f = find('#studio .opt, #studio .result-card a', main); if (f) f.focus({ preventScroll: true }); }
    else if (act === 'qm') { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); blankSave(); }
    else if (act === 'blank-clear') {
      if (b.getAttribute('data-sure')) { store.set('studio:' + blankKind(), { f: {}, q: {} }); app.route({ keepScroll: true }); }
      else { b.setAttribute('data-sure', '1'); b.textContent = 'Tap again to clear'; }
    }
  });
  main.addEventListener('input', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-bf')) blankSave(); });
  main.addEventListener('change', function (e) {
    if (e.target.name === 'blankKind') { store.set('studio:kind', e.target.value); app.route({ keepScroll: true }); var r = find('input[name="blankKind"]:checked', main); if (r) r.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (!L || !document.getElementById('lab') || e.ctrlKey || e.metaKey || e.altKey || !/^[a-e]$/i.test(e.key)) return;
    if (e.target.matches && e.target.matches('input, textarea, select')) return;
    var q = L.queue[L.i], k = 'abcde'.indexOf(e.key.toLowerCase());
    if (q && q.order[k] !== undefined && L.picked === null) { e.preventDefault(); pick(q.order[k]); }
  });

  /* ---------- search ---------- */
  function add(ttl, text, href) { app.SEARCH_INDEX.push({ title: ttl, text: text, href: href, kind: 'Lab' }); }
  add('Labs', 'Practice drills and the conceptualization studio.', '#/labs');
  LABS.forEach(function (lab) { lab.drills.forEach(function (d) { add(lab.title + ': ' + d.title, d.sub + ' ' + d.items.slice(0, 6).map(function (it) { return plain(it.q); }).join(' '), '#/labs/' + lab.id + '/' + d.id); }); });
  STUDIO.cases.forEach(function (c) { add('Studio: ' + c.title, c.sub + ' ' + plain(c.intro), '#/labs/studio/' + c.id); });
  add('Blank diagram', 'Cognitive conceptualization diagram to fill in for practice. Problem-based and strengths-based.', '#/labs/studio/blank');

  return {
    leave: function () { L = null; S = null; },
    meta: function () { return totalRight() + ' of ' + total() + ' right'; }
  };
};
