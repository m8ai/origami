// Weitere Figuren – die Papierformen werden mit fold.js berechnet.
const RAUTE = 'Drehe das Quadrat wie eine Raute. ';
const A4_RECT = [[40, 15], [160, 15], [160, 185], [40, 185]];
const WEISS_AUGE = (x, y) => `<circle fill="#fff" cx="${x}" cy="${y}" r="4.5"/><circle class="ink" cx="${x}" cy="${y}" r="2.4"/>`;

// --- Marienkäfer --------------------------------------------------------------
const kaefer = (() => {
  const a = sheet(DIAMOND);
  const b = fold(a, [20, 100, 180, 100], [100, 20], { c: 'p' });
  const c = foldBoth(b, [100, 100, 18.1, 157.4], [20, 101]);
  const d = fold(fold(c, [0, 112, 200, 112], [100, 100], { back: true }), [0, 162, 200, 162], [100, 180], { back: true });
  return {
    id: 'kaefer', name: 'Marienkäfer', level: 1, time: '10 Min.', paper: 'square',
    colors: ['#fecaca', '#ef4444'],
    intro: 'Ein Glückskäfer mit zwei Flügeln. Wie viele Punkte bekommt deiner?',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + V(20, 100, 180, 100) + A(100, 28, 100, 170, 0.3),
        text: RAUTE + 'Falte die obere Spitze nach unten auf die untere Spitze.' },
      { svg: show(b) + VV(100, 100, 53, 133) + AA(25, 96, 70, 170, -0.15),
        text: 'Falte die linke und die rechte Ecke schräg nach unten. Lass in der Mitte einen Spalt frei. Das sind die Flügel!' },
      { svg: show(c) + M(78, 112, 122, 112) + M(70, 162, 130, 162),
        text: 'Falte die Spitze oben und die Spitzen unten ein kleines Stück nach hinten. So wird der Käfer schön rund.' },
      { vb: '30 65 140 140',
        svg: show(d) + `<polygon class="ink" points="83,112 117,112 135.7,125 64.3,125"/>` + WEISS_AUGE(88, 118) + WEISS_AUGE(112, 118) +
          [[63, 134], [77, 134], [72, 151], [137, 134], [123, 134], [128, 151]].map(([x, y]) => `<circle class="ink" cx="${x}" cy="${y}" r="4"/>`).join(''),
        text: 'Male den Kopf schwarz an. Dann bekommt der Käfer Augen und Punkte. Fertig ist dein Glückskäfer!' },
    ],
  };
})();

// --- Pinguin ------------------------------------------------------------------
const pinguin = (() => {
  const a = sheet(DIAMOND);
  const b = foldBoth(a, [100, 20, 20, 158.6], [20, 100]);
  const c = fold(b, [0, 50, 200, 50], [100, 20], { c: 'p' });
  const d = fold(c, [0, 160, 200, 160], [100, 180], { back: true });
  return {
    id: 'pinguin', name: 'Pinguin', level: 1, time: '10 Min.', paper: 'square',
    colors: ['#f1f5f9', '#64748b'],
    intro: 'Watschel, watschel! Ein Pinguin mit weißem Bauch.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + VV(100, 20, 49.3, 107.8 + 21.5) + AA(26, 100, 66, 124, -0.3),
        text: RAUTE + 'Falte die linke und die rechte Ecke schräg nach innen. Sie sollen sich nicht berühren – dazwischen bleibt der Bauch frei.' },
      { svg: show(b) + V(78, 50, 122, 50) + A(106, 24, 106, 78, -0.5),
        text: 'Falte die obere Spitze nach unten. Das wird der Schnabel.' },
      { svg: show(c) + M(74, 160, 126, 160),
        text: 'Falte die untere Spitze nach hinten. So kann der Pinguin stehen.' },
      { vb: '30 35 140 140',
        svg: show(d) + `<polygon points="82.7,50 117.3,50 100,80" fill="#fb923c" stroke="#2b2730" stroke-width="1.6"/>` + WEISS_AUGE(83, 62) + WEISS_AUGE(117, 62),
        text: 'Male den Schnabel orange und die Flügel dunkel an. Noch zwei Augen dazu – fertig ist dein Pinguin!' },
    ],
  };
})();

// --- Tannenbaum ---------------------------------------------------------------
const baum = (() => {
  const a = sheet(DIAMOND), base = 133.14;
  const b = foldBoth(a, [100, 20, 38.8, 167.8], [20, 100]);
  const c = fold(b, [0, base, 200, base], [100, 180], { c: 'p' });
  const d = fold(c, [0, 122, 200, 122], [100, 90], { only: (l, i, n) => i === n - 1 });
  const e = flipOver(d);
  const f = fold(e, [0, 149, 200, 149], [100, 157], { back: true });
  const kugel = (x, y, col) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${col}" stroke="#2b2730" stroke-width="1"/>`;
  return {
    id: 'tannenbaum', name: 'Tannenbaum', level: 2, time: '10 Min.', paper: 'square',
    colors: ['#86efac', '#22a35a'],
    intro: 'Oh Tannenbaum! Zum Bemalen, Bekleben und Aufhängen.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + K(100, 20, 100, 180) + VV(100, 20, 53.1, 133.1) + AA(26, 100, 93, 128, -0.3),
        text: RAUTE + 'Falte es von links nach rechts in der Mitte und klappe es wieder auf. Dann falte die beiden oberen Kanten genau zur Mittellinie.' },
      { svg: show(b) + V(53.1, base, 146.9, base) + A(108, 174, 108, 92, -0.35),
        text: 'Jetzt sieht es aus wie ein Drachen. Falte die untere Spitze nach oben.' },
      { svg: show(c) + V(64, 122, 136, 122) + A(106, 92, 106, 154, -0.4),
        text: 'Falte die Spitze wieder nach unten, aber etwas höher als vorher. Sie schaut unten heraus – das wird der Stamm.' },
      { svg: show(d) + FLIP(170, 35), text: 'Dreh das Papier um.' },
      { svg: show(e) + M(82, 149, 118, 149), text: 'Falte die Spitze vom Stamm ein kleines Stück nach hinten.' },
      { vb: '20 5 160 160',
        svg: show(f) + PATH('M100 6 l3.5 8 8.5 1 -6 6 1.5 8.5 -7.5 -4 -7.5 4 1.5 -8.5 -6 -6 8.5 -1z', 'star') +
          kugel(97, 58, '#f87171') + kugel(108, 78, '#facc15') + kugel(88, 92, '#60a5fa') + kugel(118, 110, '#f472b6') + kugel(98, 115, '#fb923c') + kugel(74, 122, '#facc15'),
        text: 'Male bunte Kugeln und einen Stern auf. Fertig ist dein Tannenbaum!' },
    ],
  };
})();

// --- Herz ---------------------------------------------------------------------
const herz = (() => {
  const a = sheet(DIAMOND);
  const b = fold(a, [0, 60, 200, 60], [100, 20]);
  const c = fold(b, [0, 120, 200, 120], [100, 180]);
  const d = foldBoth(c, [100, 120, 40, 60], [20, 100], { c: 'p' });
  const e = flipOver(d, 'p');
  const f = foldBoth(fold(e, [0, 48, 200, 48], [80, 40], { back: true }), [57, 40, 57, 100], [50, 70], { back: true });
  return {
    id: 'herz', name: 'Herz', level: 2, time: '10 Min.', paper: 'square',
    colors: ['#fda4af', '#e11d48'],
    intro: 'Zum Verschenken an jemanden, den du lieb hast.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + K(100, 20, 100, 180) + K(20, 100, 180, 100) + V(60, 60, 140, 60) + A(106, 26, 106, 94, -0.35),
        text: RAUTE + 'Falte es einmal quer und einmal längs in der Mitte und klappe es wieder auf. Falte dann die obere Spitze genau zur Mitte.' },
      { svg: show(b) + V(40, 120, 160, 120) + A(108, 172, 108, 66, -0.3),
        text: 'Falte die untere Spitze ganz nach oben bis zur oberen Kante.' },
      { svg: show(c) + K(100, 60, 100, 120) + VV(100, 120, 50, 70) + AA(26, 106, 76, 38, 0.45),
        text: 'Falte die linke und die rechte Seite nach oben. Die unteren Kanten treffen sich genau in der Mitte.' },
      { svg: show(d) + FLIP(170, 40), text: 'Man erkennt schon das Herz! Dreh das Papier um.' },
      { vb: '30 10 140 140', svg: show(e) + M(70, 48, 90, 48) + M(110, 48, 130, 48) + M(57, 56, 57, 82) + M(143, 56, 143, 82),
        text: 'Falte die vier Ecken ein kleines Stück nach hinten. So wird das Herz schön rund.' },
      { vb: '40 25 120 120', svg: `<g style="--c1:#fb7185">${show(f)}</g>`,
        text: 'Fertig ist dein Herz! Schreib eine liebe Nachricht darauf und verschenke es.' },
    ],
  };
})();

// --- Hase ---------------------------------------------------------------------
const hase = (() => {
  const a = sheet(DIAMOND);
  const b = fold(a, [20, 100, 180, 100], [100, 180], { c: 'p' });
  const c = fold(b, [0, 88, 200, 88], [100, 99]);
  const d = fold(c, [0, 50, 200, 50], [100, 20], { only: (l) => l.c === 'p' });
  const e = foldBoth(d, [100, 88, 23.4, 23.7], [20, 90], { c: 'p' });
  const f = fold(e, [0, 80, 200, 80], [100, 87]);
  const g = flipOver(f, 'p');
  return {
    id: 'hase', name: 'Hase', level: 2, time: '10 Min.', paper: 'square',
    colors: ['#e9d5ff', '#a78bfa'],
    intro: 'Ein Häschen mit ganz langen Ohren.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + V(20, 100, 180, 100) + A(108, 172, 108, 28, -0.3),
        text: RAUTE + 'Falte die untere Spitze nach oben auf die obere Spitze.' },
      { vb: '0 -30 200 200', svg: show(b) + V(32, 88, 168, 88) + A(100, 106, 100, 74, 0.5),
        text: 'Falte unten einen schmalen Streifen nach oben, etwa so breit wie dein Finger.' },
      { vb: '0 -30 200 200', svg: show(c) + V(70, 50, 130, 50) + A(106, 24, 106, 74, -0.4),
        text: 'Falte die obere Spitze (beide Lagen) nach unten.' },
      { vb: '0 -30 200 200', svg: show(d) + VV(100, 88, 63, 57) + AA(18, 72, 68, 12, 0.3),
        text: 'Falte die linke und die rechte Seite schräg nach oben. Das werden die langen Ohren!' },
      { vb: '30 -20 140 140', svg: show(e) + V(90, 80, 110, 80) + A(104, 92, 104, 72, -0.4) + FLIP(152, 95),
        text: 'Falte die kleine Spitze unten nach oben. Dann dreh das Papier um.' },
      { vb: '40 -15 120 120',
        svg: show(g) + EYE(86, 60, 3.5) + EYE(114, 60, 3.5) + `<ellipse fill="#f472b6" cx="100" cy="67" rx="3.5" ry="2.5"/>` +
          PATH('M100 69.5 q-3 5 -6 2 M100 69.5 q3 5 6 2'),
        text: 'Male Augen, Nase und Mund auf. Fertig ist dein Häschen!' },
    ],
  };
})();

// --- Wal ----------------------------------------------------------------------
const wal = (() => {
  const a = sheet(DIAMOND);
  const up = [180, 100, 32.2, 38.8], down = [180, 100, 32.2, 161.2];
  const b = fold(fold(a, up, [100, 20]), down, [100, 180]);
  const c = fold(b, [45, 0, 45, 200], [20, 100], { c: 'p' });
  const d = fold(c, [0, 100, 200, 100], [100, 180], { back: true });
  const e = fold(d, [140, 100, 186, 61.4], [180, 100], { c: 'p' });
  return {
    id: 'wal', name: 'Wal', level: 2, time: '10 Min.', paper: 'square',
    colors: ['#bae6fd', '#38bdf8'],
    intro: 'Ein großer Wal, der eine Wasserfontäne pustet.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + K(20, 100, 180, 100) + V(180, 100, 66.9, 53.1) + V(180, 100, 66.9, 146.9) +
          A(100, 27, 72, 92, 0.3) + A(100, 173, 72, 108, -0.3),
        text: RAUTE + 'Falte es von oben nach unten in der Mitte und klappe es wieder auf. Falte dann die beiden rechten Kanten genau zur Mittellinie.' },
      { svg: show(b) + V(45, 75, 45, 125) + A(23, 93, 66, 93, 0.5),
        text: 'Falte die linke Spitze nach innen. Das wird die Nase vom Wal.' },
      { svg: show(c) + M(45, 100, 180, 100),
        text: 'Falte die untere Hälfte nach hinten, genau an der Mittellinie.' },
      { vb: '0 -20 200 200', svg: show(d) + V(140, 100, 153.3, 88.9) + A(180, 94, 152, 62, -0.35),
        text: 'Falte die Spitze rechts schräg nach oben. Das ist die Schwanzflosse!' },
      { vb: '10 -10 170 150',
        svg: show(e) + EYE(80, 80, 4) + PATH('M46 90 q16 6 30 -1') +
          PATH('M84 50 q-2 -20 -16 -20 M84 50 q2 -20 16 -20 M84 50 v-26', 'water'),
        text: 'Male ein Auge und einen Mund auf. Fertig ist dein Wal!' },
    ],
  };
})();

// --- Lesezeichen --------------------------------------------------------------
const lesezeichen = (() => {
  const a = sheet(DIAMOND);
  const b = fold(a, [20, 100, 180, 100], [100, 180], { c: 'p' });
  const c = fold(b, [0, 60, 200, 60], [100, 20], { only: (l, i, n) => i === n - 1 });
  const d = foldBoth(c, [100, 100, 60, 60], [20, 99], { c: 'p' });
  const zahn = (x) => `<polygon points="${x - 5},60 ${x + 5},60 ${x},69" fill="#fff" stroke="#2b2730" stroke-width="1"/>`;
  return {
    id: 'lesezeichen', name: 'Monster-Lesezeichen', level: 2, time: '10 Min.', paper: 'square',
    colors: ['#d9f99d', '#84cc16'],
    intro: 'Das Monster knabbert an der Buchecke und merkt sich deine Seite.',
    steps: [
      ...quadratSteps(),
      { svg: show(a) + V(20, 100, 180, 100) + A(108, 172, 108, 28, -0.3),
        text: RAUTE + 'Falte die untere Spitze nach oben auf die obere Spitze.' },
      { vb: '0 -30 200 200', svg: show(b) + V(60, 60, 140, 60) + A(106, 26, 106, 94, -0.35),
        text: 'Oben liegen zwei Spitzen. Falte nur die vordere Spitze nach unten bis zur Kante. Das wird die Tasche.' },
      { vb: '0 -30 200 200', svg: show(c) + VV(100, 100, 60, 60) + AA(24, 92, 92, 24, 0.3),
        text: 'Falte die linke und die rechte Ecke nach oben zur Spitze.' },
      { vb: '30 -10 140 140', svg: show(d) + VV(60, 60, 100, 60) + AA(94, 32, 90, 82, 0.35),
        text: 'Falte die beiden Spitzen wieder nach unten und stecke sie in die Tasche hinein.' },
      { vb: '40 0 120 120',
        svg: P2([[60, 60], [140, 60], [100, 20]]) + P([[60, 60], [140, 60], [100, 100]]) +
          [75, 88, 112, 125].map(zahn).join('') +
          `<circle cx="90" cy="46" r="7" fill="#fff" stroke="#2b2730"/><circle class="ink" cx="91" cy="47" r="3"/>` +
          `<circle cx="110" cy="46" r="7" fill="#fff" stroke="#2b2730"/><circle class="ink" cx="109" cy="47" r="3"/>`,
        text: 'Male Augen und Zähne auf. Stecke die Tasche über die Ecke einer Buchseite. Fertig ist dein Lesezeichen!' },
    ],
  };
})();

// --- Briefumschlag (direkt A4) -------------------------------------------------
const brief = (() => {
  const a = sheet(A4_RECT);
  const b = foldBoth(a, [100, 15, 40, 75], [40, 15]);
  const c = fold(b, [0, 137, 200, 137], [100, 185], { c: 'p' });
  const d = fold(c, [0, 75, 200, 75], [100, 15]);
  return {
    id: 'brief', name: 'Briefumschlag', level: 1, time: '5 Min.', paper: 'a4',
    colors: ['#fef3c7', '#fcd34d'],
    intro: 'Brief schreiben, zusammenfalten, fertig: Das Blatt ist sein eigener Umschlag.',
    steps: [
      { svg: show(a) + V(100, 15, 100, 185) + A(55, 100, 145, 100, 0.25, true),
        text: 'Schreib oder male zuerst deinen Brief. Lege das Blatt hochkant hin, die Schrift nach oben. Falte es der Länge nach in der Mitte und klappe es wieder auf.' },
      { svg: show(a) + K(100, 15, 100, 185) + VV(100, 15, 40, 75) + AA(45, 22, 94, 72, -0.3),
        text: 'Falte die beiden oberen Ecken zur Mittellinie.' },
      { svg: show(b) + V(40, 137, 160, 137) + A(140, 180, 140, 94, -0.3),
        text: 'Falte den unteren Rand nach oben, bis kurz unter die schrägen Klappen.' },
      { svg: show(c) + V(40, 75, 160, 75) + A(107, 22, 107, 128, -0.3),
        text: 'Falte die obere Spitze nach unten. Der Umschlag ist zu!' },
      { vb: '20 25 160 160', svg: show(d) + PATH('M100 134 c-16 -10 -10 -20 -3 -18 q3 1 3 4 q0 -3 3 -4 c7 -2 13 8 -3 18z', 'heart'),
        text: 'Klebe die Spitze mit einem Sticker fest und schreib einen Namen auf die Rückseite. Fertig ist deine Post!' },
    ],
  };
})();

// --- Gleiter (direkt A4) -------------------------------------------------------
const gleiter = (() => {
  const a = sheet(A4_RECT);
  const b = foldBoth(a, [100, 15, 40, 75], [40, 15]);
  const c = fold(b, [0, 80, 200, 80], [100, 15], { c: 'p' });
  const d = foldBoth(c, [85, 80, 40, 143.6], [40, 80]);
  // nur die Spitze (Lagen mit Eckpunkt ganz unten in der Mitte) hochklappen
  const tip = (l) => l.poly.some(([x, y]) => Math.abs(x - 100) < 0.1 && Math.abs(y - 145) < 0.1);
  const e = fold(d, [0, 123, 200, 123], [100, 145], { only: tip, c: 'p' });
  return {
    id: 'gleiter', name: 'Segelflieger', level: 2, time: '10 Min.', paper: 'a4',
    colors: ['#ddd6fe', '#a78bfa'],
    intro: 'Breite Flügel, stumpfe Nase: Er segelt langsam und lange.',
    steps: [
      { svg: show(a) + V(100, 15, 100, 185) + A(55, 100, 145, 100, 0.25, true),
        text: 'Lege das Blatt hochkant hin. Falte es der Länge nach in der Mitte und klappe es wieder auf.' },
      { svg: show(a) + K(100, 15, 100, 185) + VV(100, 15, 40, 75) + AA(45, 22, 94, 72, -0.3),
        text: 'Falte die beiden oberen Ecken zur Mittellinie.' },
      { svg: show(b) + V(40, 80, 160, 80) + A(107, 22, 107, 138, -0.3),
        text: 'Falte die ganze Spitze nach unten. Die Faltlinie liegt knapp unter den schrägen Klappen.' },
      { svg: show(c) + K(100, 80, 100, 185) + VV(85, 80, 40, 143.6) + AA(44, 84, 94, 120, -0.3),
        text: 'Falte die oberen Ecken zur Mittellinie. Oben bleibt ein kleines gerades Stück frei – das ist die Nase. Unten schaut die Spitze heraus.' },
      { vb: '20 60 160 140', svg: show(d) + V(84, 123, 116, 123) + A(106, 145, 106, 104, -0.4),
        text: 'Klappe die kleine Spitze nach oben über die beiden Ecken. Sie hält alles fest.' },
      { vb: '20 60 160 140', svg: show(e) + M(100, 80, 100, 185),
        text: 'Falte den Flieger an der Mittellinie nach hinten zusammen. Die kleine Spitze bleibt außen.' },
      { svg: P([[30, 140], [30, 120.5], [112.7, 62], [166.5, 62], [166.5, 140]]) + V(33.5, 118, 166.5, 118) +
          A(150, 68, 150, 166, -0.25) + TXT(30, 157, 'Nase', 'lbl small'),
        text: 'Falte den Flügel nach unten. Unten bleibt ein etwa 2 cm hoher Griff stehen. Dreh den Flieger um und falte den anderen Flügel genauso.' },
      { svg: P([[97, 25], [32.5, 110], [32.5, 168], [97, 168]]) + P([[103, 25], [167.5, 110], [167.5, 168], [103, 168]]) +
          R(97, 25, 6, 143, 'p2'),
        text: 'Stelle die Flügel waagerecht. Halte ihn am Griff und schiebe ihn ganz sanft nach vorne. Er segelt!' },
    ],
  };
})();

// Neue Figuren einsortieren: leichte zuerst
FIGURES.push(kaefer, pinguin, brief, baum, herz, hase, wal, lesezeichen, gleiter);
FIGURES.sort((x, y) => x.level - y.level);
