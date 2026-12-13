(function () {
  const app = document.getElementById('app');
  const backBtn = document.getElementById('back');
  const STORE = 'origami-done';
  const done = new Set(JSON.parse(localStorage.getItem(STORE) || '[]'));
  let filter = 0;

  const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const levelName = ['', 'Leicht', 'Mittel', 'Knifflig'];

  function svg(step, fig, cls = '') {
    const vb = step.vb || '0 0 200 200';
    return `<svg class="${cls}" viewBox="${vb}" style="--c1:${fig.colors[0]};--c2:${fig.colors[1]}" role="img" aria-hidden="true">${step.svg}</svg>`;
  }

  function tags(fig) {
    const paper = fig.paper === 'a4'
      ? '<span class="tag a4">📄 direkt aus A4</span>'
      : '<span class="tag cut">✂ A4 → Quadrat</span>';
    return `<span class="tag stars" title="${levelName[fig.level]}">${stars(fig.level)}</span>` +
      `<span class="tag">⏱ ${fig.time}</span>${paper}`;
  }

  // ---------- Übersicht ----------
  function renderHome() {
    stopSpeaking();
    backBtn.classList.add('hidden');
    document.title = 'Origami-Werkstatt – Falten mit einem A4-Blatt';
    app.innerHTML = '';
    app.appendChild(document.getElementById('tpl-home').content.cloneNode(true));

    app.querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', +c.dataset.level === filter);
      c.addEventListener('click', () => {
        filter = +c.dataset.level;
        app.querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
        fillGrid();
      });
    });
    fillGrid();
  }

  function fillGrid() {
    const grid = document.getElementById('grid');
    grid.innerHTML = FIGURES.filter((f) => !filter || f.level === filter).map((f) => `
      <button class="card" data-id="${f.id}" aria-label="${f.name} falten">
        ${done.has(f.id) ? '<span class="done-badge">✓ geschafft</span>' : ''}
        <div class="thumb">${svg(f.steps[f.steps.length - 1], f)}</div>
        <div class="body">
          <h3>${f.name}</h3>
          <p class="desc">${f.intro}</p>
          <div class="tags">${tags(f)}</div>
        </div>
      </button>`).join('');
    grid.querySelectorAll('.card').forEach((c) =>
      c.addEventListener('click', () => { location.hash = `#/${c.dataset.id}/1`; }));
  }

  // ---------- Anleitung ----------
  let current = null; // { fig, i, seen }

  function renderDetail(fig, i) {
    backBtn.classList.remove('hidden');
    if (!current || current.fig !== fig) {
      app.innerHTML = '';
      app.appendChild(document.getElementById('tpl-detail').content.cloneNode(true));
      current = { fig, i, seen: new Set() };
      app.querySelector('.fig-name').textContent = fig.name;
      app.querySelector('.meta').innerHTML = tags(fig);
      app.querySelector('.dots').innerHTML = fig.steps.map((_, k) =>
        `<button class="dot" role="tab" aria-label="Schritt ${k + 1}" data-k="${k}"></button>`).join('');
      app.querySelectorAll('.dot').forEach((d) => d.addEventListener('click', () => go(+d.dataset.k)));
      app.querySelector('.prev').addEventListener('click', () => go(current.i - 1));
      app.querySelector('.next').addEventListener('click', () => {
        if (current.i < fig.steps.length - 1) go(current.i + 1);
        else finish(fig);
      });
      app.querySelector('.speak').addEventListener('click', toggleSpeak);
      addSwipe(app.querySelector('.diagram'));
      window.scrollTo(0, 0);
    }
    current.i = i;
    current.seen.add(i);
    document.title = `${fig.name} – Schritt ${i + 1} | Origami-Werkstatt`;

    const step = fig.steps[i];
    app.querySelector('.diagram').innerHTML = svg(step, fig, 'enter');
    app.querySelector('.step-count').textContent = `Schritt ${i + 1} von ${fig.steps.length}`;
    app.querySelector('.step-text').textContent = step.text;
    app.querySelectorAll('.dot').forEach((d, k) => {
      d.classList.toggle('current', k === i);
      d.classList.toggle('seen', current.seen.has(k));
    });
    app.querySelector('.prev').disabled = i === 0;
    const next = app.querySelector('.next');
    const last = i === fig.steps.length - 1;
    next.textContent = last ? 'Geschafft! 🎉' : 'Weiter →';
    next.classList.toggle('finish', last);
    if (speaking) speak(step.text);
  }

  function go(i) {
    if (!current) return;
    const n = current.fig.steps.length;
    if (i < 0 || i >= n) return;
    history.replaceState(null, '', `#/${current.fig.id}/${i + 1}`);
    renderDetail(current.fig, i);
  }

  function finish(fig) {
    done.add(fig.id);
    localStorage.setItem(STORE, JSON.stringify([...done]));
    confetti();
    if (speaking) speak(`Super gemacht! Dein ${fig.name} ist fertig.`);
    setTimeout(() => { location.hash = '#/'; }, 1600);
  }

  function addSwipe(el) {
    let x0 = null, y0 = null;
    el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(current.i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // ---------- Vorlesen ----------
  let speaking = false;
  const canSpeak = 'speechSynthesis' in window;
  function speak(text) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = 0.9;
    const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith('de'));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  function stopSpeaking() { if (canSpeak) speechSynthesis.cancel(); }
  function toggleSpeak() {
    speaking = !speaking;
    const b = app.querySelector('.speak');
    b.classList.toggle('on', speaking);
    b.textContent = speaking ? '🔊 Vorlesen an' : '🔊 Vorlesen';
    if (speaking) speak(current.fig.steps[current.i].text); else stopSpeaking();
  }

  // ---------- Konfetti ----------
  function confetti() {
    const box = document.getElementById('confetti');
    const colors = ['#f472b6', '#facc15', '#60a5fa', '#34d399', '#a78bfa', '#fb923c'];
    for (let k = 0; k < 80; k++) {
      const i = document.createElement('i');
      i.style.left = Math.random() * 100 + 'vw';
      i.style.background = colors[k % colors.length];
      i.style.animationDuration = 1.2 + Math.random() * 1.6 + 's';
      i.style.animationDelay = Math.random() * 0.4 + 's';
      i.style.borderRadius = k % 3 ? '2px' : '50%';
      box.appendChild(i);
    }
    setTimeout(() => { box.innerHTML = ''; }, 3500);
  }

  // ---------- Routing ----------
  function route() {
    const m = location.hash.match(/^#\/([\w-]+)(?:\/(\d+))?/);
    const fig = m && FIGURES.find((f) => f.id === m[1]);
    if (!fig) { current = null; renderHome(); return; }
    const i = Math.min(Math.max((+m[2] || 1) - 1, 0), fig.steps.length - 1);
    renderDetail(fig, i);
  }

  backBtn.addEventListener('click', () => { location.hash = '#/'; });
  document.getElementById('home').addEventListener('click', () => { location.hash = '#/'; });
  document.addEventListener('keydown', (e) => {
    if (!current) return;
    if (e.key === 'ArrowRight') go(current.i + 1);
    if (e.key === 'ArrowLeft') go(current.i - 1);
    if (e.key === 'Escape') location.hash = '#/';
  });
  window.addEventListener('hashchange', route);
  route();
})();
