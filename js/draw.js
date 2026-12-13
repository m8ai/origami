// Kleine Zeichenhelfer für die Faltdiagramme (SVG, Koordinaten meist 0..200)
const r1 = (n) => Math.round(n * 10) / 10;

function pts(list) {
  return list.map(([x, y]) => `${r1(x)},${r1(y)}`).join(' ');
}

// Papierfläche (Vorderseite) und umgeklappte Lage (dunkler)
function P(list) { return `<polygon class="p" points="${pts(list)}"/>`; }
function P2(list) { return `<polygon class="p2" points="${pts(list)}"/>`; }
function R(x, y, w, h, cls = 'p') {
  return `<polygon class="${cls}" points="${pts([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])}"/>`;
}

// Talfalte (nach vorne falten), Bergfalte (nach hinten), vorhandener Knick, Schnittlinie
function V(x1, y1, x2, y2) { return `<line class="valley" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`; }
function M(x1, y1, x2, y2) { return `<line class="mountain" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`; }
function K(x1, y1, x2, y2) { return `<line class="crease" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`; }
function CUT(x1, y1, x2, y2) { return `<line class="cut" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`; }

function head(x, y, tx, ty) {
  const len = Math.hypot(tx, ty) || 1;
  const ux = tx / len, uy = ty / len;
  const s = 9, w = 5.5;
  return `<polygon class="ahead" points="${pts([
    [x, y],
    [x - ux * s - uy * w, y - uy * s + ux * w],
    [x - ux * s + uy * w, y - uy * s - ux * w],
  ])}"/>`;
}

// Gebogener Pfeil von (x1,y1) nach (x2,y2). bend = Ausbeulung (Anteil der Länge, Vorzeichen = Seite)
function A(x1, y1, x2, y2, bend = 0.3, both = false) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const cx = mx - (y2 - y1) * bend, cy = my + (x2 - x1) * bend;
  let s = `<path class="arrow" d="M${r1(x1)} ${r1(y1)} Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}"/>`;
  s += head(x2, y2, x2 - cx, y2 - cy);
  if (both) s += head(x1, y1, x1 - cx, y1 - cy);
  return s;
}

// Symbol "Papier umdrehen"
function FLIP(x, y) {
  return `<g class="flip" transform="translate(${x} ${y})">
    <circle r="15" class="flip-bg"/>
    <path class="arrow" d="M-8 -3 A9 9 0 1 1 -3 7"/>
    ${head(-3, 7, 5, 4)}
  </g>`;
}

function SCISSORS(x, y, rot = 0) {
  return `<text class="scissors" x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})">✂</text>`;
}

function TXT(x, y, t, cls = 'lbl') { return `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`; }

// Gesicht-Zeichnungen
function EYE(x, y, r = 5) { return `<circle class="ink" cx="${x}" cy="${y}" r="${r}"/><circle fill="#fff" cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.3}"/>`; }
function PATH(d, cls = 'ink-line') { return `<path class="${cls}" d="${d}"/>`; }
