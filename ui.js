// Shared file viewer, case binder, dossier, evidence board & routing used by index.html and explore.html
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  window.$ = $;

  // --- Safe DOM & URL helpers ---
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null && text !== '') node.textContent = String(text);
    if (cls) node.className = cls;
    return node;
  }

  function safeUrl(raw, allowRelative) {
    if (typeof raw !== 'string') return '';
    const u = raw.trim();
    if (!u) return '';
    if (u.startsWith('mailto:')) return u;
    if (allowRelative && /^[a-zA-Z0-9._/-]+$/.test(u) && !u.startsWith('//')) return u;
    try {
      const parsed = new URL(u, location.href);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    } catch (e) {}
    return '';
  }

  function makeLink(text, url, opts = {}) {
    const clean = safeUrl(url, !!opts.allowRelative);
    if (!clean) return el('span', text);
    const a = el('a', text, opts.cls || '');
    a.href = clean;
    if (opts.download) a.setAttribute('download', '');
    if (!clean.startsWith('mailto:') && !opts.sameTab) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  // --- Persistent state: seen files & mute ---
  let seen = new Set();
  try {
    seen = new Set(JSON.parse(localStorage.getItem('seen') || '[]'));
  } catch (e) {}
  window.seen = seen;

  function markSeenKey(key) {
    if (!key) return;
    seen.add(key);
    try {
      localStorage.setItem('seen', JSON.stringify([...seen]));
    } catch (e) {}
    dispatchEvent(new Event('seen'));
  }

  function markSeen(i) {
    if (FILES[i]) markSeenKey(FILES[i].key);
  }

  function isMuted() {
    try {
      const v = localStorage.getItem('muted');
      return v === 'true' || v === '1';
    } catch (e) {
      return false;
    }
  }

  function setMuted(flag) {
    const next = !!flag;
    try {
      localStorage.setItem('muted', String(next));
    } catch (e) {}
    dispatchEvent(new Event('mute'));
    return next;
  }

  window.isMuted = isMuted;
  window.setMuted = setMuted;

  // --- Sound effect (paper rustle) ---
  let audio;
  function rustle() {
    if (isMuted()) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audio = audio || new Ctx();
      if (audio.state === 'suspended') {
        audio.resume().catch(() => {});
      }
      const n = Math.floor(audio.sampleRate * 0.32);
      const buf = audio.createBuffer(1, n, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n) ** 2 * 0.16;
      }
      const src = audio.createBufferSource();
      const fl = audio.createBiquadFilter();
      fl.type = 'bandpass';
      fl.frequency.value = 2400;
      src.buffer = buf;
      src.connect(fl).connect(audio.destination);
      src.start();
    } catch (e) {}
  }

  // --- URL hash helpers ---
  const closingProgrammatically = new Set();
  let routingHash = false;

  function setHash(name) {
    if (routingHash) return;
    const target = name ? '#' + name : '';
    if (location.hash === target) return;
    try {
      history.replaceState(null, '', location.pathname + location.search + target);
    } catch (e) {}
  }

  function clearHash() {
    if (!location.hash) return;
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
  }

  // --- Create dialog skeletons purely via DOM APIs ---
  function createDialog(id, label) {
    const d = el('dialog');
    d.id = id;
    if (label) d.setAttribute('aria-label', label);
    document.body.append(d);
    return d;
  }

  function closeBtn(label = 'Close') {
    const b = el('button', label);
    b.type = 'button';
    return b;
  }

  // 1) File dialog (#dlg)
  const dlg = createDialog('dlg', 'Archive file');
  const dlgTop = el('div', '', 'dlg-top');
  const dlgTitle = el('h2');
  dlgTop.append(dlgTitle);
  const dlgSub = el('p', '', 'dlg-sub');
  const dlgAvail = el('p', '', 'dlg-avail');
  dlgAvail.hidden = true;
  const dlgList = el('ul', '', 'file-list');
  const dlgActions = el('div', '', 'dlg-actions');
  const dlgClose = closeBtn('Close file');
  dlgClose.onclick = () => dlg.close();
  dlgActions.append(dlgClose);
  dlg.append(dlgTop, dlgSub, dlgAvail, dlgList, dlgActions);

  // 2) Case Files Binder (#book)
  const book = createDialog('book', 'Case files');
  const pagesEl = el('div');
  pagesEl.id = 'pages';
  const ctrl = el('div');
  ctrl.id = 'ctrl';
  const prevBtn = closeBtn('← Back');
  prevBtn.id = 'prev';
  const countEl = el('span');
  countEl.id = 'count';
  countEl.setAttribute('aria-live', 'polite');
  const shutBtn = closeBtn('Close');
  shutBtn.id = 'shut';
  const nextBtn = closeBtn('Turn →');
  nextBtn.id = 'next';
  ctrl.append(prevBtn, countEl, shutBtn, nextBtn);
  book.append(pagesEl, ctrl);

  // 3) Dossier dialog (#dossier)
  const dossierDlg = createDialog('dossier', 'Subject dossier and field notes');

  // 4) Evidence Board dialog (#evidence)
  const evidenceDlg = createDialog('evidence', 'Evidence board');

  // 5) Case Closed / Progress summary (#summary)
  const summaryDlg = createDialog('summary', 'Case summary');

  // 6) Toast live banner (#toast) — uses top-layer popover when supported
  const toastEl = el('div');
  toastEl.id = 'toast';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.setAttribute('aria-atomic', 'true');
  if ('popover' in HTMLElement.prototype) {
    toastEl.setAttribute('popover', 'manual');
  }
  document.body.append(toastEl);

  const allDialogs = [dlg, book, dossierDlg, evidenceDlg, summaryDlg];

  // Close other dialogs when transitioning between modals
  function closeOthers(keep) {
    allDialogs.forEach(d => {
      if (d !== keep && d.open) {
        closingProgrammatically.add(d);
        d.close();
      }
    });
  }

  // Clear hash when user closes any dialog (Escape, Close button, backdrop click)
  allDialogs.forEach(d => {
    d.addEventListener('close', () => {
      if (d === evidenceDlg) {
        clearEvidenceSelection();
      }
      if (closingProgrammatically.delete(d)) return;
      if (d !== summaryDlg) {
        clearHash();
      }
    });
    // Backdrop click closes dialog cleanly
    d.addEventListener('pointerdown', e => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) d.close();
    });
  });

  // --- Toast notifications ---
  let toastTimer = null;
  function toast(msg) {
    if (!msg) return;
    toastEl.textContent = String(msg);
    clearTimeout(toastTimer);
    if (typeof toastEl.showPopover === 'function') {
      try {
        if (toastEl.matches(':popover-open')) toastEl.hidePopover();
        toastEl.showPopover();
      } catch (e) {}
    }
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => {
        if (!toastEl.classList.contains('show') && typeof toastEl.hidePopover === 'function') {
          try {
            if (toastEl.matches(':popover-open')) toastEl.hidePopover();
          } catch (e) {}
        }
      }, 220);
    }, 2400);
  }
  window.toast = toast;

  // --- Clipboard copy helper with legacy fallback ---
  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.left = '-9999px';
        document.body.append(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  // --- openFile(i) ---
  function openFile(i) {
    const f = FILES[i];
    if (!f) return;
    markSeen(i);
    if (f.projects) {
      rustle();
      openBook(0, true);
      return;
    }

    closeOthers(dlg);
    rustle();
    dlgTitle.textContent = f.title;
    dlgSub.textContent = f.sub || '';
    dlgSub.hidden = !f.sub;

    const isBlue = f.key === 'blue';
    if (isBlue && typeof SITE !== 'undefined' && SITE.availability) {
      dlgAvail.textContent = SITE.availability;
      dlgAvail.hidden = false;
    } else {
      dlgAvail.hidden = true;
    }

    const items = f.items.filter(x => x.url || !x.hideIfNoUrl).slice();
    if (isBlue && typeof RESUME !== 'undefined' && RESUME && String(RESUME).trim()) {
      items.push({
        name: 'Download Résumé',
        note: 'PDF copy of CV',
        url: String(RESUME).trim(),
        download: true,
        allowRelative: true
      });
    }

    dlgList.replaceChildren(
      ...items.map((x, k) => {
        const li = el('li');
        li.style.setProperty('--n', k);

        const head = el('div', '', 'item-head');
        const main = el('div', '', 'item-main');
        if (x.url) {
          main.append(makeLink(x.name, x.url, { download: x.download, allowRelative: x.allowRelative }));
        } else {
          main.append(el('strong', x.name));
        }

        const tools = el('div', '', 'item-tools');
        if (x.stamp) {
          tools.append(el('span', 'VERIFIABLE', 'stamp'));
        }
        if (x.copyValue) {
          const btn = el('button', 'Copy', 'copy-btn');
          btn.type = 'button';
          btn.setAttribute('aria-label', `Copy ${x.name}`);
          let stampReset = null;
          btn.onclick = () => {
            copyText(x.copyValue).then(() => {
              const old = tools.querySelector('.stamp-copied');
              if (old) old.remove();
              const copiedStamp = el('span', 'COPIED', 'stamp stamp-copied');
              tools.prepend(copiedStamp);
              btn.textContent = 'Copied ✓';
              toast(`Copied ${x.copyValue}`);
              clearTimeout(stampReset);
              stampReset = setTimeout(() => {
                copiedStamp.remove();
                btn.textContent = 'Copy';
              }, 2000);
            }).catch(() => {
              toast('Could not copy automatically.');
            });
          };
          tools.append(btn);
        }

        head.append(main, tools);
        li.append(head);
        if (x.note) li.append(el('p', x.note));
        return li;
      })
    );

    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    setHash(f.key);
  }
  window.openFile = openFile;

  // --- Case Files Binder (#book) ---
  let page = 0;
  let sheets = [];
  let activeCategory = 'All';

  function shot(p) {
    const f = el('figure');
    const i = el('img');
    i.src = safeUrl(p.shot, true) || '';
    i.alt = `${p.name} screenshot`;
    i.loading = 'lazy';
    f.append(i);
    if (p.caption) f.append(el('figcaption', p.caption));
    return f;
  }

  function buildBook() {
    const cover = el('section', '', 'page toc');
    cover.append(el('h2', 'Case Files'));
    cover.append(el('p', `${PROJECTS.length} documented builds. Filter by discipline or open any case.`, 'toc-lead'));

    const cats = (typeof PROJECT_CATEGORIES !== 'undefined' && Array.isArray(PROJECT_CATEGORIES))
      ? PROJECT_CATEGORIES
      : ['All', ...new Set(PROJECTS.map(p => p.category).filter(Boolean))];

    const tabBar = el('div', '', 'filter-tabs');
    tabBar.setAttribute('role', 'tablist');
    tabBar.setAttribute('aria-label', 'Filter projects by category');

    const tocList = el('div', '', 'toc-list');
    const tocButtons = PROJECTS.map((p, i) => {
      const b = el('button', '', 'toc-item');
      b.type = 'button';
      b.dataset.category = p.category || '';
      const label = el('span', `${String(i + 1).padStart(2, '0')}  ${p.name}`);
      const meta = el('span', p.category || '', 'toc-item-meta');
      b.append(label, meta);
      b.onclick = () => go(i + 1);
      tocList.append(b);
      return b;
    });

    function applyFilter(cat) {
      activeCategory = cat;
      tabBar.querySelectorAll('.filter-tab').forEach(t => {
        t.setAttribute('aria-selected', String(t.dataset.category === cat));
      });
      tocButtons.forEach(btn => {
        btn.hidden = cat !== 'All' && btn.dataset.category !== cat;
      });
    }

    cats.forEach(cat => {
      const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === cat).length;
      const tab = el('button', `${cat} (${count})`, 'filter-tab');
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.dataset.category = cat;
      tab.setAttribute('aria-selected', String(cat === activeCategory));
      tab.onclick = () => applyFilter(cat);
      tabBar.append(tab);
    });

    const tocFoot = el('div', '', 'toc-foot');
    tocFoot.append(el('span', 'Explore skill-to-project links:'));
    const evBtn = el('button', 'Evidence Board →');
    evBtn.type = 'button';
    evBtn.onclick = () => openEvidence();
    tocFoot.append(evBtn);

    cover.append(tabBar, tocList, tocFoot);

    const rest = PROJECTS.map((p, i) => {
      const s = el('section', '', 'page');
      const meta = el('div', '', 'page-meta');
      meta.append(el('span', `CASE No. ${String(i + 1).padStart(2, '0')}`, 'tag'));
      if (p.category) meta.append(el('span', p.category, 'cat-chip'));

      const ul = el('ul');
      (p.points || []).forEach(t => ul.append(el('li', t)));

      const linksRow = el('div', '', 'page-links');
      if (p.demo && String(p.demo).trim()) {
        linksRow.append(makeLink('Live demo ↗', p.demo));
      }
      if (p.video && String(p.video).trim()) {
        linksRow.append(makeLink('Watch demo ↗', p.video));
      }
      linksRow.append(makeLink('View the code on GitHub ↗', p.repo));

      s.append(
        meta,
        el('h2', p.name),
        ...(p.tag ? [el('p', p.tag, 'tag')] : []),
        el('p', p.about),
        ul,
        el('p', `Stack: ${p.stack}`, 'page-stack'),
        ...(p.shot ? [shot(p)] : []),
        linksRow
      );
      return s;
    });

    const end = el('section', '', 'page');
    end.append(
      el('h2', 'Case closed?'),
      el('p', 'All of my public repositories, test notes, and research prototypes live on GitHub.'),
      el('div', '', 'page-links')
    );
    const endLinks = end.lastElementChild;
    endLinks.append(makeLink('github.com/Bot-Manav ↗', GITHUB));
    const endDossier = closeBtn('Open Dossier');
    endDossier.className = 'btn-secondary';
    endDossier.onclick = () => openDossier();
    endLinks.append(endDossier);

    sheets = [cover, ...rest, end];
    sheets.forEach((s, i) => {
      s.style.zIndex = sheets.length - i;
    });
    pagesEl.replaceChildren(...sheets);
  }

  function updateBookHash(n) {
    if (n >= 1 && n <= PROJECTS.length) {
      setHash(`case-${n}`);
    } else {
      setHash('red');
    }
  }

  function go(n, quiet) {
    const target = Math.max(0, Math.min(sheets.length - 1, n));
    if (target !== page && !quiet) rustle();
    page = target;
    sheets.forEach((s, i) => {
      s.classList.toggle('turned', i < page);
      s.inert = i !== page;
    });
    if (sheets[page]) sheets[page].scrollTop = 0;
    countEl.textContent = `Page ${page + 1} / ${sheets.length}`;
    prevBtn.disabled = page === 0;
    nextBtn.disabled = page === sheets.length - 1;
    if (book.open) updateBookHash(page);
  }

  buildBook();

  function openBook(startPage = 0, quiet = false) {
    const parsed = Number.isInteger(startPage) ? startPage : parseInt(startPage, 10) || 0;
    const clamped = Math.max(0, Math.min(sheets.length - 1, parsed));
    markSeenKey('red');
    closeOthers(book);
    if (!quiet) rustle();
    if (!book.open) book.showModal();
    go(clamped, true);
    updateBookHash(clamped);
  }
  window.openBook = openBook;

  prevBtn.onclick = () => go(page - 1);
  nextBtn.onclick = () => go(page + 1);
  shutBtn.onclick = () => book.close();

  addEventListener('keydown', e => {
    if (!book.open) return;
    if (e.key === 'ArrowRight') go(page + 1);
    if (e.key === 'ArrowLeft') go(page - 1);
  });

  let sx = null;
  pagesEl.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a, [role="tab"]')) {
      sx = null;
      return;
    }
    sx = e.clientX;
  });
  pagesEl.addEventListener('pointerup', e => {
    if (sx !== null && Math.abs(e.clientX - sx) > 60) {
      go(page + (e.clientX < sx ? 1 : -1));
    }
    sx = null;
  });
  pagesEl.style.touchAction = 'pan-y';

  // --- openDossier() ---
  let dossierBuilt = false;
  function buildDossier() {
    if (dossierBuilt || typeof DOSSIER === 'undefined') return;
    dossierBuilt = true;

    const top = el('div', '', 'dlg-top');
    const titleWrap = el('div');
    if (DOSSIER.code) titleWrap.append(el('div', DOSSIER.code, 'dossier-code'));
    titleWrap.append(el('h2', DOSSIER.headline));
    top.append(titleWrap, el('span', 'DOSSIER', 'stamp stamp-static'));

    const edu = DOSSIER.education ? el('p', DOSSIER.education, 'dossier-edu') : null;
    const avail = DOSSIER.availability ? el('p', DOSSIER.availability, 'dlg-avail') : null;
    const summary = el('p', DOSSIER.summary);

    const focusHeading = el('h3', 'Focus Areas');
    const focusUl = el('ul', '', 'focus-list');
    (DOSSIER.focus || []).forEach(item => focusUl.append(el('li', item)));

    const skillsHeading = el('h3', 'Skills Matrix');
    const skillsGrid = el('div', '', 'skills-grid');
    (DOSSIER.skills || []).forEach(group => {
      const card = el('div', '', 'skill-card');
      card.append(el('h4', group.group));
      const tags = el('div', '', 'skill-tags');
      (group.items || []).forEach(item => tags.append(el('span', item, 'skill-tag')));
      card.append(tags);
      skillsGrid.append(card);
    });

    const notesSection = [];
    if (typeof LAB_NOTES !== 'undefined' && Array.isArray(LAB_NOTES) && LAB_NOTES.length) {
      notesSection.push(el('h3', 'Field Notes'));
      const notesWrap = el('div', '', 'lab-notes');
      LAB_NOTES.forEach(note => {
        const card = el('article', '', 'lab-note');
        if (note.tag) card.append(el('div', note.tag, 'lab-note-tag'));
        card.append(el('h4', note.title));
        card.append(el('p', note.summary));
        if (note.url) card.append(makeLink('Read repository notes ↗', note.url));
        notesWrap.append(card);
      });
      notesSection.push(notesWrap);
    }

    const actions = el('div', '', 'dlg-actions');
    const cBtn = closeBtn('Close dossier');
    cBtn.onclick = () => dossierDlg.close();
    const evBtn = closeBtn('Evidence Board →');
    evBtn.className = 'btn-secondary';
    evBtn.onclick = () => openEvidence();
    const contactIdx = FILES.findIndex(f => f.key === 'blue');
    actions.append(cBtn, evBtn);
    if (contactIdx >= 0) {
      const ctBtn = closeBtn('Contacts →');
      ctBtn.className = 'btn-secondary';
      ctBtn.onclick = () => openFile(contactIdx);
      actions.append(ctBtn);
    }

    dossierDlg.replaceChildren(
      top,
      ...(edu ? [edu] : []),
      ...(avail ? [avail] : []),
      summary,
      focusHeading,
      focusUl,
      skillsHeading,
      skillsGrid,
      ...notesSection,
      actions
    );
  }

  function openDossier() {
    buildDossier();
    closeOthers(dossierDlg);
    rustle();
    if (!dossierDlg.open) dossierDlg.showModal();
    dossierDlg.scrollTop = 0;
    setHash('dossier');
  }
  window.openDossier = openDossier;

  // --- openEvidence() ---
  let evidenceBuilt = false;
  let boardStage = null;
  let boardSvg = null;
  let groupButtons = new Map();
  let projectButtons = new Map();
  let threadEls = [];
  let lockedGroup = null;
  let hoverState = null; // { type: 'group'|'project', id }

  function clearEvidenceSelection() {
    lockedGroup = null;
    hoverState = null;
    updateEvidenceHighlight();
    if (boardClearBtn) boardClearBtn.hidden = true;
  }

  let boardClearBtn = null;

  function updateEvidenceHighlight() {
    const active = hoverState || (lockedGroup ? { type: 'group', id: lockedGroup } : null);
    if (boardClearBtn) boardClearBtn.hidden = !lockedGroup;

    if (!active) {
      groupButtons.forEach(b => {
        b.classList.remove('active', 'dim');
        b.setAttribute('aria-pressed', 'false');
      });
      projectButtons.forEach(b => b.classList.remove('active', 'dim'));
      threadEls.forEach(t => t.el.classList.remove('active', 'dim'));
      return;
    }

    if (active.type === 'group') {
      const gId = active.id;
      const connectedProjects = new Set(
        PROJECTS.map((p, idx) => ((p.skills || []).includes(gId) ? idx : -1)).filter(idx => idx >= 0)
      );
      groupButtons.forEach((b, id) => {
        b.classList.toggle('active', id === gId);
        b.classList.toggle('dim', id !== gId);
        b.setAttribute('aria-pressed', String(id === lockedGroup));
      });
      projectButtons.forEach((b, idx) => {
        b.classList.toggle('active', connectedProjects.has(idx));
        b.classList.toggle('dim', !connectedProjects.has(idx));
      });
      threadEls.forEach(t => {
        const hit = t.group === gId;
        t.el.classList.toggle('active', hit);
        t.el.classList.toggle('dim', !hit);
      });
    } else {
      const pIdx = active.id;
      const connectedGroups = new Set((PROJECTS[pIdx] && PROJECTS[pIdx].skills) || []);
      groupButtons.forEach((b, id) => {
        b.classList.toggle('active', connectedGroups.has(id));
        b.classList.toggle('dim', !connectedGroups.has(id));
        b.setAttribute('aria-pressed', String(id === lockedGroup));
      });
      projectButtons.forEach((b, idx) => {
        b.classList.toggle('active', idx === pIdx);
        b.classList.toggle('dim', idx !== pIdx);
      });
      threadEls.forEach(t => {
        const hit = t.project === pIdx;
        t.el.classList.toggle('active', hit);
        t.el.classList.toggle('dim', !hit);
      });
    }
  }

  function layoutThreads() {
    if (!boardStage || !boardSvg || !evidenceDlg.open) return;
    const sr = boardStage.getBoundingClientRect();
    if (!sr.width || !sr.height) return;

    boardSvg.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);
    boardSvg.setAttribute('width', String(sr.width));
    boardSvg.setAttribute('height', String(sr.height));

    threadEls.forEach(t => {
      const gb = groupButtons.get(t.group);
      const pb = projectButtons.get(t.project);
      if (!gb || !pb) return;
      const gr = gb.getBoundingClientRect();
      const pr = pb.getBoundingClientRect();
      const x1 = gr.right - sr.left;
      const y1 = gr.top + gr.height / 2 - sr.top;
      const x2 = pr.left - sr.left;
      const y2 = pr.top + pr.height / 2 - sr.top;
      const dx = Math.max(24, (x2 - x1) * 0.45);
      const sag = 10 + Math.abs(y2 - y1) * 0.06;
      t.el.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${(y1 + sag).toFixed(1)}, ${(x2 - dx).toFixed(1)} ${(y2 + sag).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    });
  }

  function buildEvidence() {
    if (evidenceBuilt) return;
    evidenceBuilt = true;

    const groups = (typeof EVIDENCE_GROUPS !== 'undefined' && Array.isArray(EVIDENCE_GROUPS))
      ? EVIDENCE_GROUPS
      : [];

    const top = el('div', '', 'dlg-top');
    top.append(el('h2', 'Evidence Board'), el('span', 'LINK MAP', 'stamp stamp-static'));

    const sub = el('p', 'Trace how technical disciplines connect across every case file.', 'dlg-sub');

    const toolbar = el('div', '', 'board-toolbar');
    toolbar.append(el('span', 'Hover or focus any pin to highlight threads. Click a skill to pin it; click a case to open it.'));
    boardClearBtn = el('button', 'Clear filter ×', 'board-clear');
    boardClearBtn.type = 'button';
    boardClearBtn.hidden = true;
    boardClearBtn.onclick = clearEvidenceSelection;
    toolbar.append(boardClearBtn);

    boardStage = el('div', '', 'board-stage');
    const SVG_NS = 'http://www.w3.org/2000/svg';
    boardSvg = document.createElementNS(SVG_NS, 'svg');
    boardSvg.classList.add('board-threads');
    boardSvg.setAttribute('aria-hidden', 'true');

    const groupsCol = el('div', '', 'board-groups');
    groups.forEach(g => {
      const count = PROJECTS.filter(p => (p.skills || []).includes(g.id)).length;
      const btn = el('button', '', 'board-node');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.append(el('span', g.label, 'board-node-title'), el('span', `${count} linked ${count === 1 ? 'case' : 'cases'}`, 'board-node-count'));

      btn.addEventListener('pointerenter', () => {
        hoverState = { type: 'group', id: g.id };
        updateEvidenceHighlight();
      });
      btn.addEventListener('pointerleave', () => {
        hoverState = null;
        updateEvidenceHighlight();
      });
      btn.addEventListener('focus', () => {
        hoverState = { type: 'group', id: g.id };
        updateEvidenceHighlight();
      });
      btn.addEventListener('blur', () => {
        hoverState = null;
        updateEvidenceHighlight();
      });
      btn.onclick = () => {
        lockedGroup = lockedGroup === g.id ? null : g.id;
        updateEvidenceHighlight();
      };

      groupButtons.set(g.id, btn);
      groupsCol.append(btn);
    });

    const projectsCol = el('div', '', 'board-projects');
    PROJECTS.forEach((p, idx) => {
      const card = el('button', '', 'board-card');
      card.type = 'button';
      card.append(
        el('span', `${String(idx + 1).padStart(2, '0')} · ${p.name}`, 'board-card-title'),
        el('span', p.category || '', 'board-card-cat')
      );

      card.addEventListener('pointerenter', () => {
        hoverState = { type: 'project', id: idx };
        updateEvidenceHighlight();
      });
      card.addEventListener('pointerleave', () => {
        hoverState = null;
        updateEvidenceHighlight();
      });
      card.addEventListener('focus', () => {
        hoverState = { type: 'project', id: idx };
        updateEvidenceHighlight();
      });
      card.addEventListener('blur', () => {
        hoverState = null;
        updateEvidenceHighlight();
      });
      card.onclick = () => openBook(idx + 1);

      projectButtons.set(idx, card);
      projectsCol.append(card);
    });

    // Build SVG threads for every valid group -> project connection
    threadEls = [];
    groups.forEach(g => {
      PROJECTS.forEach((p, idx) => {
        if ((p.skills || []).includes(g.id)) {
          const path = document.createElementNS(SVG_NS, 'path');
          path.classList.add('board-thread');
          boardSvg.append(path);
          threadEls.push({ group: g.id, project: idx, el: path });
        }
      });
    });

    boardStage.append(boardSvg, groupsCol, projectsCol);

    const actions = el('div', '', 'dlg-actions');
    const cBtn = closeBtn('Close board');
    cBtn.onclick = () => evidenceDlg.close();
    const casesBtn = closeBtn('Case Files Binder →');
    casesBtn.onclick = () => openBook(0);
    const dosBtn = closeBtn('Dossier →');
    dosBtn.onclick = () => openDossier();
    actions.append(cBtn, casesBtn, dosBtn);

    evidenceDlg.replaceChildren(top, sub, toolbar, boardStage, actions);

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => layoutThreads());
      ro.observe(boardStage);
    }
    addEventListener('resize', () => {
      if (evidenceDlg.open) layoutThreads();
    });
  }

  function openEvidence() {
    buildEvidence();
    closeOthers(evidenceDlg);
    rustle();
    if (!evidenceDlg.open) evidenceDlg.showModal();
    evidenceDlg.scrollTop = 0;
    clearEvidenceSelection();
    requestAnimationFrame(() => layoutThreads());
    setTimeout(layoutThreads, 120);
    setHash('evidence');
  }
  window.openEvidence = openEvidence;

  // --- openCaseClosed(collectedClues) ---
  function openCaseClosed(collectedClues) {
    closeOthers(summaryDlg);
    rustle();

    const clueSource = (typeof CLUES !== 'undefined' && Array.isArray(CLUES)) ? CLUES : [];
    const totalClues = clueSource.length;
    const totalFiles = FILES.length;
    const foundFiles = FILES.filter(f => seen.has(f.key)).length;

    const collectedSet = new Set();
    let collectedCount = 0;
    if (Array.isArray(collectedClues)) {
      collectedClues.forEach(item => {
        if (typeof item === 'string') collectedSet.add(item);
        else if (typeof item === 'number' && clueSource[item]) collectedSet.add(clueSource[item][0]);
        else if (item && typeof item === 'object' && typeof item.text === 'string') collectedSet.add(item.text);
      });
      collectedCount = clueSource.length
        ? clueSource.filter(c => collectedSet.has(c[0])).length
        : collectedSet.size;
    } else if (collectedClues instanceof Set) {
      collectedClues.forEach(item => {
        if (typeof item === 'string') collectedSet.add(item);
      });
      collectedCount = clueSource.length
        ? clueSource.filter(c => collectedSet.has(c[0])).length
        : collectedSet.size;
    } else if (typeof collectedClues === 'number' && Number.isFinite(collectedClues)) {
      collectedCount = Math.max(0, Math.min(totalClues, Math.floor(collectedClues)));
    }

    const allDone = foundFiles >= totalFiles && collectedCount >= totalClues;
    const stampLabel = allDone ? 'CASE CLOSED' : 'CASE PROGRESS';

    const top = el('div', '', 'dlg-top');
    top.append(el('h2', allDone ? 'Archive Complete' : 'Investigation Log'), el('span', stampLabel, 'stamp stamp-static'));

    const stats = el('div', '', 'summary-stats');
    const fBox = el('div', '', 'stat-box');
    fBox.append(el('div', 'Files Reviewed', 'stat-label'), el('div', `${foundFiles}/${totalFiles}`, 'stat-val'));
    const cBox = el('div', '', 'stat-box');
    cBox.append(el('div', 'Clues Recovered', 'stat-label'), el('div', `${collectedCount}/${totalClues}`, 'stat-val'));
    stats.append(fBox, cBox);

    const clueHeading = el('h3', 'Recovered Evidence');
    const clueUl = el('ul', '', 'clue-list');
    clueSource.forEach((c, idx) => {
      const text = Array.isArray(c) ? c[0] : String(c);
      const found = collectedSet.size > 0 ? collectedSet.has(text) : idx < collectedCount;
      const li = el('li', '', found ? 'clue-item' : 'clue-item unfound');
      li.style.setProperty('--n', idx);
      li.append(
        el('span', found ? '✓' : '·', 'clue-mark'),
        el('span', found ? `Clue #${idx + 1}: ${text}` : `Clue #${idx + 1} — not yet recovered`)
      );
      clueUl.append(li);
    });

    const actions = el('div', '', 'dlg-actions');
    const cBtn = closeBtn('Close');
    cBtn.onclick = () => summaryDlg.close();
    const quickLink = makeLink('Quick view', 'quick.html', { cls: 'btn-link', allowRelative: true, sameTab: true });
    const ghLink = makeLink('GitHub ↗', GITHUB, { cls: 'btn-link' });
    const dosBtn = closeBtn('Dossier');
    dosBtn.className = 'btn-secondary';
    dosBtn.onclick = () => openDossier();
    const blueIdx = FILES.findIndex(f => f.key === 'blue');
    actions.append(cBtn, quickLink, ghLink, dosBtn);
    if (blueIdx >= 0) {
      const ctBtn = closeBtn('Contacts');
      ctBtn.className = 'btn-secondary';
      ctBtn.onclick = () => openFile(blueIdx);
      actions.append(ctBtn);
    }

    summaryDlg.replaceChildren(top, stats, clueHeading, clueUl, actions);
    if (!summaryDlg.open) summaryDlg.showModal();
    summaryDlg.scrollTop = 0;
  }
  window.openCaseClosed = openCaseClosed;

  // --- Hash routing ---
  function handleHashRoute() {
    const raw = (location.hash || '').trim().toLowerCase();
    if (!raw || raw === '#') return;
    const h = raw.slice(1);

    routingHash = true;
    try {
      const fileIdx = FILES.findIndex(f => f.key.toLowerCase() === h);
      if (fileIdx >= 0) {
        openFile(fileIdx);
        return;
      }

      const caseMatch = /^case-(\d+)$/.exec(h);
      if (caseMatch) {
        const n = parseInt(caseMatch[1], 10);
        if (n >= 1 && n <= PROJECTS.length) {
          openBook(n, true);
          return;
        }
      }

      if (h === 'dossier') {
        openDossier();
        return;
      }

      if (h === 'evidence') {
        openEvidence();
      }
    } finally {
      routingHash = false;
    }
  }
  window.handleHashRoute = handleHashRoute;

  addEventListener('hashchange', handleHashRoute);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleHashRoute, { once: true });
  } else {
    queueMicrotask(handleHashRoute);
  }
})();
