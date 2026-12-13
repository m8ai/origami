// Alle Figuren: jede wird aus genau EINEM DIN-A4-Blatt gefaltet.
// step = { svg, text, vb? }  (vb = SVG-viewBox, Standard "0 0 200 200")

const DIAMOND = [[100, 20], [180, 100], [100, 180], [20, 100]];

// --- Gemeinsame Schritte: aus A4 ein Quadrat machen ---------------------------
function quadratSteps(keepStrip = false) {
  return [
    {
      svg: R(40, 15, 120, 170) + V(160, 15, 40, 135) + A(47, 22, 152, 128, 0.28),
      text: 'Lege das A4-Blatt hochkant vor dich. Falte die obere linke Ecke nach unten, sodass die obere Kante genau auf der rechten Kante liegt. Gut glatt streichen!',
    },
    {
      svg: P([[160, 15], [160, 185], [40, 185], [40, 135]]) + P2([[160, 15], [160, 135], [40, 135]]) +
        CUT(30, 135, 170, 135) + SCISSORS(14, 143),
      text: keepStrip
        ? 'Unten bleibt ein Streifen übrig. Schneide ihn an der Kante ab. Wirf ihn nicht weg – wir brauchen ihn später noch!'
        : 'Unten bleibt ein Streifen übrig. Schneide ihn an der Kante ab (oder knicke ihn ein paar Mal fest hin und her und reiße ihn vorsichtig ab).',
    },
    {
      svg: R(40, 40, 120, 120) + K(160, 40, 40, 160) + TXT(100, 185, 'Quadrat!'),
      text: 'Klappe das Dreieck wieder auf. Super – jetzt hast du ein Quadrat!',
    },
  ];
}

// --- Papierflieger ------------------------------------------------------------
const flieger = {
  id: 'flieger', name: 'Papierflieger', level: 1, time: '5 Min.', paper: 'a4',
  colors: ['#bfdbfe', '#93c5fd'],
  intro: 'Der Klassiker! Ein schneller Pfeil-Flieger, der weit fliegt.',
  steps: [
    {
      svg: R(40, 15, 120, 170) + V(100, 15, 100, 185) + A(55, 100, 145, 100, 0.25, true),
      text: 'Lege das Blatt hochkant hin. Falte es der Länge nach genau in der Mitte und klappe es wieder auf.',
    },
    {
      svg: R(40, 15, 120, 170) + K(100, 15, 100, 185) + V(100, 15, 40, 75) + V(100, 15, 160, 75) +
        A(45, 22, 94, 72, -0.3) + A(155, 22, 106, 72, 0.3),
      text: 'Falte die beiden oberen Ecken zur Mittellinie.',
    },
    {
      svg: P([[100, 15], [160, 75], [160, 185], [40, 185], [40, 75]]) +
        P2([[100, 15], [40, 75], [100, 75]]) + P2([[100, 15], [160, 75], [100, 75]]) +
        K(100, 75, 100, 185) + V(100, 15, 40, 160) + V(100, 15, 160, 160) +
        A(45, 110, 94, 100, -0.3) + A(155, 110, 106, 100, 0.3),
      text: 'Falte die neuen schrägen Kanten noch einmal zur Mitte.',
    },
    {
      svg: P([[100, 15], [160, 160], [160, 185], [40, 185], [40, 160]]) +
        P2([[100, 15], [40, 160], [100, 100]]) + P2([[100, 15], [160, 160], [100, 100]]) +
        M(100, 15, 100, 185),
      text: 'Falte den Flieger an der Mittellinie nach hinten zusammen. Die Klappen sind jetzt außen.',
    },
    {
      svg: P([[20, 140], [156.5, 62], [180, 62], [180, 140]]) + V(22, 138, 180, 104) +
        A(165, 70, 165, 128, -0.35) + TXT(24, 158, 'Spitze', 'lbl small'),
      text: 'Falte den Flügel nach unten, sodass die obere Kante auf die untere Kante trifft. Dreh den Flieger um und falte den anderen Flügel genauso.',
    },
    {
      svg: P([[100, 20], [30, 172], [100, 158]]) + P([[100, 20], [170, 172], [100, 158]]) +
        P2([[100, 20], [94, 160], [100, 185], [106, 160]]) +
        PATH('M30 40 l-18 -10 M40 60 l-22 -6 M170 40 l18 -10 M160 60 l22 -6', 'motion'),
      text: 'Klappe die Flügel waagerecht auf. Halte den Flieger unten am Rumpf und wirf ihn mit Schwung geradeaus. Guten Flug!',
    },
  ],
};

// --- Papierhut ----------------------------------------------------------------
const hutSteps = [
  {
    svg: R(40, 15, 120, 170) + V(40, 100, 160, 100) + A(100, 22, 100, 178, 0.3),
    text: 'Lege das Blatt hochkant hin. Falte es von oben nach unten in der Mitte zusammen.',
  },
  {
    svg: R(20, 45, 160, 113) + V(100, 45, 100, 158) + A(40, 100, 160, 100, 0.25, true) +
      TXT(100, 35, 'geschlossene Kante oben', 'lbl small'),
    text: 'Die geschlossene Kante ist oben. Falte das Papier von links nach rechts in der Mitte und klappe es wieder auf.',
  },
  {
    svg: R(20, 45, 160, 113) + K(100, 45, 100, 158) + V(100, 45, 20, 125) + V(100, 45, 180, 125) +
      A(25, 50, 95, 120, -0.3) + A(175, 50, 105, 120, 0.3),
    text: 'Falte die beiden oberen Ecken zur Mittellinie. Unten bleibt ein Streifen frei.',
  },
  {
    svg: P([[100, 45], [180, 125], [180, 158], [20, 158], [20, 125]]) +
      P2([[100, 45], [20, 125], [100, 125]]) + P2([[100, 45], [180, 125], [100, 125]]) +
      V(20, 125, 180, 125) + A(150, 152, 150, 108, 0.35) + FLIP(178, 28),
    text: 'Falte den unteren Streifen (nur die vordere Lage) nach oben. Dreh das Papier um und falte den anderen Streifen genauso nach oben.',
  },
];

const hut = {
  id: 'hut', name: 'Papierhut', level: 2, time: '5 Min.', paper: 'a4',
  colors: ['#fecaca', '#f87171'],
  intro: 'Ein echter Faltenhut – genau richtig für Puppen, Teddys und Kuscheltiere.',
  steps: [
    ...hutSteps,
    {
      svg: P([[100, 45], [180, 125], [20, 125]]) + K(100, 45, 100, 92) + R(20, 92, 160, 33, 'p2') +
        PATH('M100 98 l3.5 7 7.5 1 -5.5 5 1.5 7.5 -7 -3.5 -7 3.5 1.5 -7.5 -5.5 -5 7.5 -1z', 'star'),
      text: 'Fertig ist der Hut! Ziehe ihn unten etwas auseinander und setze ihn deinem Kuscheltier auf. Tipp: Die überstehenden Ecken kannst du nach hinten klappen.',
    },
  ],
};

// --- Papierschiff -------------------------------------------------------------
const schiff = {
  id: 'schiff', name: 'Papierschiff', level: 3, time: '10 Min.', paper: 'a4',
  colors: ['#fed7aa', '#fb923c'],
  intro: 'Aus dem Papierhut wird ein Schiff mit Segel. Ahoi!',
  steps: [
    ...hutSteps,
    {
      svg: P([[100, 45], [180, 125], [20, 125]]) + R(20, 92, 160, 33, 'p2') +
        A(5, 150, 70, 150, 0) + A(195, 150, 130, 150, 0),
      text: 'Klappe die überstehenden Ecken des Randes um. Öffne den Hut unten und drücke die linke und die rechte Ecke zusammen.',
    },
    {
      svg: P([[100, 25], [165, 100], [100, 175], [35, 100]]) + K(100, 100, 100, 175) +
        V(35, 100, 165, 100) + A(108, 168, 108, 34, -0.3) + FLIP(178, 28),
      text: 'Jetzt hast du eine Raute. Falte die untere Spitze (nur die vordere Lage) nach oben. Dreh um und falte die andere Spitze genauso hoch.',
    },
    {
      svg: P([[100, 25], [165, 100], [35, 100]]) + P2([[100, 35], [155, 100], [45, 100]]) +
        A(5, 125, 75, 125, 0) + A(195, 125, 125, 125, 0),
      text: 'Wieder ein Dreieck! Öffne es unten und drücke die Ecken noch einmal zusammen zu einer kleinen Raute.',
    },
    {
      svg: P([[100, 40], [150, 100], [100, 160], [50, 100]]) + K(100, 40, 100, 100) +
        A(92, 52, 30, 40, 0.25) + A(108, 52, 170, 40, -0.25),
      text: 'Oben siehst du zwei lose Spitzen. Fasse sie an und ziehe sie vorsichtig nach außen auseinander. Das Schiff klappt sich auf!',
    },
    {
      svg: PATH('M0 168 q12 -8 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0', 'water') +
        P2([[100, 35], [132, 112], [68, 112]]) + P([[15, 112], [185, 112], [150, 152], [50, 152]]),
      text: 'Fertig ist dein Schiff! Es kann sogar ein Weilchen in der Badewanne schwimmen.',
    },
  ],
};

// --- Fächer -------------------------------------------------------------------
function faecherSvg() {
  let s = R(15, 40, 170, 120);
  for (let i = 1; i < 10; i++) {
    const x = 15 + i * 17;
    s += i % 2 ? V(x, 40, x, 160) : M(x, 40, x, 160);
  }
  return s + A(25, 170, 48, 170, 0.4);
}
function fanSvg() {
  let s = '';
  const n = 12, cx = 100, cy = 150, r = 95;
  for (let i = 0; i < n; i++) {
    const a1 = Math.PI + (i / n) * Math.PI, a2 = Math.PI + ((i + 1) / n) * Math.PI;
    const poly = [[cx, cy], [cx + r * Math.cos(a1), cy + r * Math.sin(a1)], [cx + r * Math.cos(a2), cy + r * Math.sin(a2)]];
    s += i % 2 ? P2(poly) : P(poly);
  }
  return s + R(94, 145, 12, 40, 'p2');
}
const faecher = {
  id: 'faecher', name: 'Fächer', level: 1, time: '10 Min.', paper: 'a4',
  colors: ['#fbcfe8', '#f472b6'],
  intro: 'Ein Fächer für heiße Tage. Vorher bunt anmalen macht ihn besonders schön!',
  steps: [
    {
      svg: faecherSvg(),
      text: 'Lege das Blatt quer. Male es zuerst bunt an, wenn du magst. Falte vom linken Rand einen etwa 2 cm breiten Streifen um.',
    },
    {
      svg: faecherSvg() + FLIP(178, 25),
      text: 'Dreh das Blatt um und falte den nächsten Streifen genauso breit. Immer abwechseln: falten, umdrehen, falten – wie eine Ziehharmonika!',
    },
    {
      svg: R(88, 20, 24, 160) + K(94, 20, 94, 180) + K(100, 20, 100, 180) + K(106, 20, 106, 180) +
        V(80, 100, 120, 100) + A(140, 175, 140, 28, -0.25),
      text: 'Jetzt hast du einen langen, schmalen Streifen. Knicke ihn genau in der Mitte nach oben um.',
    },
    {
      svg: R(88, 60, 24, 100) + K(94, 60, 94, 160) + K(100, 60, 100, 160) + K(106, 60, 106, 160) +
        `<rect class="glue" x="97" y="62" width="6" height="96" rx="2"/>` + TXT(100, 50, 'hier kleben', 'lbl small') +
        TXT(100, 174, 'Knick = Griff', 'lbl small'),
      text: 'Die beiden Hälften liegen jetzt nebeneinander. Klebe sie in der Mitte, wo sie sich innen berühren, mit etwas Kleber oder Klebeband zusammen. Der Knick unten wird dein Griff.',
    },
    {
      svg: fanSvg(),
      text: 'Ziehe die Falten oben vorsichtig auseinander. Fertig ist dein Fächer – wedel dir frischen Wind zu!',
    },
  ],
};

// --- Hund ---------------------------------------------------------------------
const hund = {
  id: 'hund', name: 'Hundegesicht', level: 1, time: '5 Min.', paper: 'square',
  colors: ['#fde68a', '#d6a35c'],
  intro: 'Ganz einfach und super süß: ein Hund mit Schlappohren.',
  steps: [
    ...quadratSteps(),
    {
      svg: P(DIAMOND) + V(20, 100, 180, 100) + A(100, 28, 100, 170, 0.3),
      text: 'Drehe das Quadrat wie eine Raute. Falte die obere Spitze nach unten auf die untere Spitze.',
    },
    {
      svg: P([[20, 100], [180, 100], [100, 180]]) + V(65, 100, 42.5, 122.5) + V(135, 100, 157.5, 122.5) +
        A(24, 96, 63, 142, -0.4) + A(176, 96, 137, 142, 0.4),
      text: 'Jetzt hast du ein Dreieck. Falte die linke und die rechte Ecke nach unten – das werden die Schlappohren!',
    },
    {
      svg: P([[65, 100], [135, 100], [157.5, 122.5], [100, 180], [42.5, 122.5]]) +
        P2([[65, 100], [42.5, 122.5], [65, 145]]) + P2([[135, 100], [157.5, 122.5], [135, 145]]) +
        V(85, 165, 115, 165) + A(108, 176, 108, 152, -0.6),
      text: 'Falte die untere Spitze ein kleines Stück nach oben. Das wird die Schnauze.',
    },
    {
      svg: P([[65, 100], [135, 100], [157.5, 122.5], [115, 165], [85, 165], [42.5, 122.5]]) + P2([[85, 165], [115, 165], [100, 150]]) +
        P2([[65, 100], [42.5, 122.5], [65, 145]]) + P2([[135, 100], [157.5, 122.5], [135, 145]]) +
        EYE(84, 122) + EYE(116, 122) + `<ellipse class="ink" cx="100" cy="150" rx="8" ry="5.5"/>` +
        PATH('M92 160 q8 6 16 0'),
      text: 'Male Augen und eine Nase auf. Wau! Fertig ist dein Hund.',
    },
  ],
};

// --- Katze --------------------------------------------------------------------
const katze = {
  id: 'katze', name: 'Katzengesicht', level: 2, time: '10 Min.', paper: 'square',
  colors: ['#fed7aa', '#f59e0b'],
  intro: 'Eine kleine Katze mit spitzen Ohren. Miau!',
  steps: [
    ...quadratSteps(),
    {
      svg: P(DIAMOND) + V(20, 100, 180, 100) + A(108, 172, 108, 28, -0.3),
      text: 'Drehe das Quadrat wie eine Raute. Falte die untere Spitze nach oben auf die obere Spitze.',
    },
    {
      svg: P([[20, 100], [180, 100], [100, 20]]) + K(100, 20, 100, 100) + V(100, 100, 60, 60) + V(100, 100, 140, 60) +
        A(26, 94, 93, 26, -0.3) + A(174, 94, 107, 26, 0.3),
      text: 'Falte die linke und die rechte Ecke hoch bis zur oberen Spitze.',
    },
    {
      vb: '30 5 140 110',
      svg: P([[100, 20], [140, 60], [100, 100], [60, 60]]) +
        P2([[100, 20], [100, 100], [60, 60]]) + P2([[100, 20], [100, 100], [140, 60]]) +
        V(100, 90, 88, 32) + V(100, 90, 112, 32) +
        A(97, 24, 72, 26, 0.5) + A(103, 24, 128, 26, -0.5),
      text: 'Klappe die beiden Spitzen in der Mitte schräg nach außen – das werden die Ohren.',
    },
    {
      vb: '30 5 140 110',
      svg: P([[100, 20], [140, 60], [100, 100], [60, 60]]) +
        P2([[88, 32], [100, 90], [100, 100], [60, 60]]) + P2([[112, 32], [100, 90], [100, 100], [140, 60]]) +
        P2([[100, 90], [88, 32], [72.2, 25.7]]) + P2([[100, 90], [112, 32], [127.8, 25.7]]) +
        M(86, 32, 114, 32) + FLIP(155, 20),
      text: 'Falte die kleine Spitze oben zwischen den Ohren nach hinten. Dann dreh die Katze um.',
    },
    {
      vb: '40 10 120 100',
      svg: P([[88, 32], [72.2, 25.7], [78.9, 41.1]]) + P([[112, 32], [127.8, 25.7], [121.1, 41.1]]) +
        P([[88, 32], [112, 32], [140, 60], [100, 100], [60, 60]]) +
        EYE(89, 56, 4) + EYE(111, 56, 4) + P2([[96, 70], [104, 70], [100, 75]]) +
        PATH('M100 75 q-4 5 -8 3 M100 75 q4 5 8 3 M86 70 l-20 -3 M86 74 l-20 3 M114 70 l20 -3 M114 74 l20 3'),
      text: 'Male Augen, Nase und Schnurrhaare auf. Miau – fertig ist deine Katze!',
    },
  ],
};

// --- Becher -------------------------------------------------------------------
const CUP_TRI = [[20, 140], [180, 140], [100, 60]];
const becher = {
  id: 'becher', name: 'Trinkbecher', level: 2, time: '10 Min.', paper: 'square',
  colors: ['#99f6e4', '#2dd4bf'],
  intro: 'Ein kleiner Becher mit Tasche – perfekt für Bonbons oder Popcorn.',
  steps: [
    ...quadratSteps(),
    {
      vb: '0 40 200 200',
      svg: P([[100, 60], [180, 140], [100, 220], [20, 140]]) + V(20, 140, 180, 140) + A(108, 212, 108, 68, -0.3),
      text: 'Drehe das Quadrat wie eine Raute. Falte die untere Spitze nach oben auf die obere Spitze. Die Faltkante ist jetzt unten.',
    },
    {
      vb: '0 30 200 140',
      svg: P(CUP_TRI) + V(113.7, 140, 133.1, 93.1) + A(174, 134, 72, 96, 0.3),
      text: 'Falte die rechte Ecke nach links, bis die Spitze die linke Kante berührt. Die obere Kante der Klappe soll schön waagerecht sein.',
    },
    {
      vb: '0 30 200 140',
      svg: P([[20, 140], [113.7, 140], [133.1, 93.1], [100, 60]]) + P2([[113.7, 140], [133.1, 93.1], [66.9, 93.1]]) +
        V(86.3, 140, 66.9, 93.1) + A(26, 134, 128, 96, -0.3),
      text: 'Jetzt falte die linke Ecke genauso nach rechts.',
    },
    {
      vb: '40 45 120 110',
      svg: P([[86.3, 140], [113.7, 140], [133.1, 93.1], [100, 60], [66.9, 93.1]]) +
        P2([[113.7, 140], [133.1, 93.1], [66.9, 93.1]]) + P2([[86.3, 140], [66.9, 93.1], [133.1, 93.1]]) +
        V(66.9, 93.1, 133.1, 93.1) + A(104, 66, 104, 118, -0.4) + FLIP(148, 60),
      text: 'Oben sind zwei Spitzen. Falte die vordere Spitze nach unten und stecke sie in die Tasche. Dreh den Becher um und falte die andere Spitze nach hinten.',
    },
    {
      vb: '40 60 120 100',
      svg: P([[66.9, 93.1], [133.1, 93.1], [113.7, 140], [86.3, 140]]) +
        P2([[66.9, 93.1], [133.1, 93.1], [100, 126.3]]) +
        `<ellipse class="p2" cx="100" cy="93" rx="33" ry="6"/>` +
        A(56, 115, 72, 115, 0) + A(144, 115, 128, 115, 0),
      text: 'Drücke die Seiten leicht zusammen – dann geht der Becher oben auf. Fertig! Wasser hält er nur kurz, aber Bonbons ganz lange.',
    },
  ],
};

// --- Himmel und Hölle ---------------------------------------------------------
function hhFlaps(outer, c) {
  // vier Klappen-Dreiecke einer Raute/eines Quadrats, die sich in der Mitte c treffen
  let s = '';
  for (let i = 0; i < outer.length; i++) s += P2([outer[i], outer[(i + 1) % outer.length], c]);
  return s;
}
const himmel = {
  id: 'himmel', name: 'Himmel und Hölle', level: 2, time: '15 Min.', paper: 'square',
  colors: ['#fef08a', '#facc15'],
  intro: 'Das Spiel zum Falten: Farben wählen, zählen, Klappe auf – was steht da wohl?',
  steps: [
    ...quadratSteps(),
    {
      svg: R(40, 40, 120, 120) + V(40, 40, 160, 160) + V(160, 40, 40, 160) + A(60, 150, 140, 150, 0.2, true),
      text: 'Falte das Quadrat diagonal in beide Richtungen und klappe es jedes Mal wieder auf. Jetzt siehst du ein Kreuz.',
    },
    {
      svg: R(40, 40, 120, 120) + K(40, 40, 160, 160) + K(160, 40, 40, 160) +
        V(100, 40, 160, 100) + V(160, 100, 100, 160) + V(100, 160, 40, 100) + V(40, 100, 100, 40) +
        A(45, 45, 92, 92, 0.15) + A(155, 45, 108, 92, -0.15) + A(45, 155, 92, 108, -0.15) + A(155, 155, 108, 108, 0.15),
      text: 'Falte alle vier Ecken genau zur Mitte.',
    },
    {
      svg: P([[100, 40], [160, 100], [100, 160], [40, 100]]) +
        hhFlaps([[100, 40], [160, 100], [100, 160], [40, 100]], [100, 100]) + FLIP(170, 30),
      text: 'Jetzt hast du ein kleineres Quadrat. Dreh das Papier um.',
    },
    {
      svg: P([[100, 40], [160, 100], [100, 160], [40, 100]]) + K(100, 40, 100, 160) + K(40, 100, 160, 100) +
        V(70, 70, 130, 70) + V(130, 70, 130, 130) + V(130, 130, 70, 130) + V(70, 130, 70, 70) +
        A(104, 46, 104, 94, -0.25) + A(154, 104, 106, 104, -0.25) + A(96, 154, 96, 106, -0.25) + A(46, 96, 94, 96, -0.25),
      text: 'Falte wieder alle vier Ecken zur Mitte.',
    },
    {
      vb: '45 45 110 110',
      svg: R(70, 70, 60, 60) + hhFlaps([[70, 70], [130, 70], [130, 130], [70, 130]], [100, 100]) +
        V(70, 100, 130, 100) + V(100, 70, 100, 130),
      text: 'Falte das kleine Quadrat einmal waagerecht und einmal senkrecht in der Mitte und klappe es wieder auf.',
    },
    {
      svg: (() => {
        let s = '';
        const q = [[40, 40], [100, 40], [40, 100], [100, 100]];
        q.forEach(([x, y], i) => {
          const c = [x + 30, y + 30];
          const sq = [[x, y], [x + 60, y], [x + 60, y + 60], [x, y + 60]];
          for (let k = 0; k < 4; k++) {
            const tri = [sq[k], sq[(k + 1) % 4], c];
            s += (k + i) % 2 ? P2(tri) : P(tri);
          }
        });
        return s + `<circle class="ink" cx="70" cy="70" r="3"/><circle class="ink" cx="130" cy="70" r="3"/>` +
          `<circle class="ink" cx="70" cy="130" r="3"/><circle class="ink" cx="130" cy="130" r="3"/>`;
      })(),
      text: 'Dreh es wieder um. Stecke Daumen und Zeigefinger beider Hände in die vier Taschen und schiebe die Spitzen zusammen. Fertig! Tipp: Male außen Farben, innen Zahlen und schreibe lustige Aufgaben unter die Klappen.',
    },
  ],
};

// --- Tulpe --------------------------------------------------------------------
const TULIP_SHAPE = (dy = 0) =>
  P([[100, 140 + dy], [53, 107 + dy], [100, 60 + dy], [147, 107 + dy]]) +
  P2([[100, 140 + dy], [72.6, 64.8 + dy], [53, 107 + dy]]) +
  P2([[100, 140 + dy], [127.4, 64.8 + dy], [147, 107 + dy]]);

const tulpe = {
  id: 'tulpe', name: 'Tulpe', level: 2, time: '15 Min.', paper: 'square',
  colors: ['#fbcfe8', '#ec4899'],
  intro: 'Eine Blume mit Stiel – der Stiel entsteht aus dem Reststreifen. So wird das ganze Blatt benutzt!',
  steps: [
    ...quadratSteps(true),
    {
      vb: '0 40 200 200',
      svg: P([[100, 60], [180, 140], [100, 220], [20, 140]]) + V(20, 140, 180, 140) + A(108, 212, 108, 68, -0.3),
      text: 'Drehe das Quadrat wie eine Raute. Falte die untere Spitze nach oben auf die obere Spitze.',
    },
    {
      vb: '0 30 200 140',
      svg: P(CUP_TRI) + V(100, 140, 53, 107) + V(100, 140, 147, 107) +
        A(25, 134, 70, 68, -0.35) + A(175, 134, 130, 68, 0.35),
      text: 'Falte die linke Ecke schräg nach oben, sodass die Spitze oben etwas herausschaut. Dann die rechte Ecke genauso. Das sind die Blütenblätter!',
    },
    {
      vb: '0 30 200 140',
      svg: TULIP_SHAPE() + FLIP(170, 50),
      text: 'Dreh die Blüte um. Schon fertig mit der Blüte!',
    },
    {
      svg: `<g style="--c1:#bbf7d0;--c2:#4ade80">` + R(20, 67, 160, 66) + V(20, 100, 180, 100) + A(186, 72, 186, 128, 0.35) + `</g>`,
      text: 'Nimm den Reststreifen von vorhin. Falte ihn der Länge nach in der Mitte, dann noch einmal und noch einmal – so wird er ein schmaler Stiel. Male ihn grün an, wenn du magst.',
    },
    {
      svg: `<g style="--c1:#bbf7d0;--c2:#4ade80">` + R(96, 100, 8, 95, 'p2') +
        P([[100, 170], [70, 135], [98, 150]]) + `</g>` + TULIP_SHAPE(-40),
      text: 'Klebe die Blüte mit etwas Kleber oder Klebeband oben auf den Stiel. Fertig ist deine Tulpe!',
    },
  ],
};

const FIGURES = [hund, flieger, faecher, hut, becher, katze, tulpe, himmel, schiff];
