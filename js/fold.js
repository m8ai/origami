// Kleine Falt-Berechnung: Papier = Liste von Lagen (unten -> oben), jede Lage { poly, c }.
// So entstehen die Umrisse nach jedem Schritt rechnerisch statt von Hand.
function sheet(poly) { return [{ poly, c: 'p' }]; }

function sideOf([x1, y1, x2, y2], [x, y]) { return (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1); }

function reflect([x1, y1, x2, y2], [x, y]) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
  return [2 * (x1 + t * dx) - x, 2 * (y1 + t * dy) - y];
}

// Teil eines konvexen Vielecks auf einer Seite der Linie (sign = +1 / -1)
function clip(poly, line, sign) {
  const out = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const da = sideOf(line, a) * sign, db = sideOf(line, b) * sign;
    if (da >= -1e-6) out.push(a);
    if ((da > 1e-6 && db < -1e-6) || (da < -1e-6 && db > 1e-6)) {
      const t = da / (da - db);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  });
  let area = 0;
  out.forEach((a, i) => { const b = out[(i + 1) % out.length]; area += a[0] * b[1] - b[0] * a[1]; });
  return Math.abs(area) > 1 ? out : null;
}

// Faltet alles, was auf der Seite des Punktes `from` liegt, über die Linie.
// opts: back = nach hinten falten, only = (Lage, Index, Anzahl) => bool, c = Farbe der Klappe
function fold(paper, line, from, opts = {}) {
  const sign = Math.sign(sideOf(line, from));
  const stay = [], moved = [];
  paper.forEach((l, i) => {
    if (opts.only && !opts.only(l, i, paper.length)) { stay.push(l); return; }
    const rest = clip(l.poly, line, -sign), flap = clip(l.poly, line, sign);
    if (rest) stay.push({ poly: rest, c: l.c });
    if (flap) moved.unshift({ poly: flap.map((q) => reflect(line, q)), c: opts.c || 'p2' });
  });
  return opts.back ? [...moved, ...stay] : [...stay, ...moved];
}

// Linke und rechte Seite spiegelbildlich falten
function foldBoth(paper, line, from, opts) {
  const m = ([x1, y1, x2, y2]) => [200 - x1, y1, 200 - x2, y2];
  return fold(fold(paper, line, from, opts), m(line), [200 - from[0], from[1]], opts);
}

function flipOver(paper, c) {
  return paper.map((l) => ({ poly: l.poly.map(([x, y]) => [200 - x, y]), c: c || l.c })).reverse();
}

function show(paper) { return paper.map((l) => (l.c === 'p' ? P(l.poly) : P2(l.poly))).join(''); }

// Faltlinie links und gespiegelt rechts
function VV(x1, y1, x2, y2) { return V(x1, y1, x2, y2) + V(200 - x1, y1, 200 - x2, y2); }
// Pfeil links und gespiegelt rechts
function AA(x1, y1, x2, y2, bend) { return A(x1, y1, x2, y2, bend) + A(200 - x1, y1, 200 - x2, y2, -bend); }
