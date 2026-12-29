// Draws the profile banner: one click travels from the screen to the server and the database, and back.
import { writeFileSync } from 'node:fs';
const W = 1200, H = 600, LOOP = 9, MID = 402, f = n => +n.toFixed(2);
const SANS = `font-family="Geist,Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"`;
let css = '', id = 0;
// Animate one element: a list of [percent, css] steps. The resting look is the finished picture.
const an = steps => { const n = 'a' + id++; css += `.${n}{animation:${n} ${LOOP}s ease-in-out infinite}@keyframes ${n}{${steps.map(([p, s]) => `${f(p)}%{${s}}`).join('')}}`; return `class="${n}"`; };
const flash = (...at) => an([[0, 'opacity:0'], ...at.flatMap(p => [[p - 2.2, 'opacity:0'], [p, 'opacity:1'], [p + 3.2, 'opacity:0']]), [100, 'opacity:0']]);
const box = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
// Screen content disappears after the click and comes back piece by piece.
const load = (at, svg) => `<g ${an([[0, 'opacity:1;transform:none'], [17, 'opacity:1;transform:none'], [20, 'opacity:0;transform:none'], [at - .1, 'opacity:0;transform:translateY(12px)'], [at + 4, 'opacity:1;transform:none'], [100, 'opacity:1;transform:none']])}>${svg}</g>`;
// Links are little voice waves; the light runs right with the question, left with the answer.
const link = (x, hs, go, back) => hs.map((h, i) => { const y = MID - h / 2, bx = x + i * 16; return c => box(bx, y, 8, h, 4, c.rest) + box(bx, y, 8, h, 4, c.hot, flash(go + i, back + hs.length - 1 - i)); });

const banner = c => {
  css = ''; id = 0;
  const wave = [14, 26, 40, 22, 46, 30, 52, 34, 20, 42, 28, 48, 24, 36, 16];
  const screen = box(56, 296, 420, 244, 16, c.panel) + `<path d="M56 332V312a16 16 0 0 1 16-16H460a16 16 0 0 1 16 16v20Z" fill="${c.bar}"/>`
    + [78, 98, 118].map(x => `<circle cx="${x}" cy="314" r="6" fill="${c.dot}"/>`).join('')
    + box(80, 352, 236, 76, 10, c.soft) + box(80, 444, 236, 76, 10, c.soft) + box(332, 352, 120, 108, 10, c.soft)
    + load(76, `<circle cx="112" cy="390" r="19" fill="${c.blue}"/><path d="M106 380l16 10-16 10Z" fill="${c.panel}"/>` + wave.map((h, i) => box(142 + i * 11, 390 - h / 2, 6, h, 3, c.blue)).join(''))
    + load(80, `<path d="M96 502L136 482L172 492L212 466L250 476L300 456" fill="none" stroke="${c.blue}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="300" cy="456" r="8" fill="${c.hot}"/>`)
    + load(84, `<circle cx="392" cy="386" r="19" fill="${c.blue}"/>` + box(352, 418, 80, 9, 4.5, c.blue) + box(364, 436, 56, 9, 4.5, c.mid))
    + `<g ${an([[0, 'transform:none'], [14, 'transform:none'], [15.5, 'transform:scale(.92)'], [18, 'transform:none'], [100, 'transform:none']])}>${box(332, 476, 120, 44, 10, c.hot)}<path d="M376 498h30m-10-9l10 9-10 9" fill="none" stroke="${c.onhot}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`
    + `<g ${an([[0, 'transform:translate(60px,48px)'], [6, 'transform:translate(60px,48px)'], [13, 'transform:none'], [22, 'transform:none'], [32, 'transform:translate(60px,48px)'], [100, 'transform:translate(60px,48px)']])}><path d="M424 502l0 38 10-9 7 16 8-4-7-15 13-1Z" fill="${c.cursor}" stroke="${c.panel}" stroke-width="3" stroke-linejoin="round"/></g>`;
  const server = [0, 1, 2].map(i => { const y = 296 + i * 66; return box(630, y, 200, 58, 10, c.panel) + box(702, y + 18, 108, 8, 4, c.mid) + box(702, y + 33, 76, 8, 4, c.mid)
    + [652, 676].map((x, k) => `<circle cx="${x}" cy="${y + 29}" r="8" fill="${c.mid}"/><circle cx="${x}" cy="${y + 29}" r="8" fill="${c.hot}" ${flash(30 + i * 1.5 + k, 64 + i * 1.5 + k)}/>`).join(''); }).join('');
  const disc = (y, h, fill, more = '') => `<path d="M970 ${y}v${h}a87 24 0 0 0 174 0v${-h}a87 24 0 0 1-174 0Z" fill="${fill}" ${more}/>`;
  const data = `<ellipse cx="1057" cy="312" rx="87" ry="24" fill="${c.panel}"/>` + [0, 1, 2].map(i => disc(321 + i * 51, 42, c.panel) + disc(321 + i * 51, 42, c.hot, flash(48 + i * 2))).join('');
  const label = (x, t, a = 'middle') => `<text x="${x}" y="272" text-anchor="${a}">${t}</text>`;
  const art = screen + link(494, [18, 34, 58, 40, 66, 46, 28, 16], 20, 68).map(d => d(c)).join('') + server + link(848, [16, 36, 62, 44, 56, 30, 16], 37, 55).map(d => d(c)).join('') + data;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Prajwal Rai, full-stack developer in Kathmandu, Nepal. Screens with React and Vue, servers with Laravel and Node.js, data in MySQL, running on Docker and AWS."><style>g{transform-box:fill-box;transform-origin:center}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<rect width="${W}" height="${H}" rx="18" fill="${c.bg}"/>
<text x="52" y="134" font-size="112" font-weight="800" letter-spacing="-4.500" fill="#fff" ${SANS}>Prajwal Rai</text>
<text x="57" y="194" font-size="36" font-weight="500" fill="${c.dim}" ${SANS}>Full-stack developer in Kathmandu, Nepal</text>
<g font-size="30" font-weight="600" fill="${c.dim}" ${SANS}>${label(57, 'React, Vue, TypeScript', 'start')}${label(730, 'Laravel, Node.js')}${label(1057, 'MySQL')}</g>
${box(610, 500, 534, 48, 10, c.slab)}<text x="877" y="534" text-anchor="middle" font-size="29" font-weight="600" fill="${c.dim}" ${SANS}>Docker and AWS</text>
${art}</svg>\n`;
};
writeFileSync('banner-light.svg', banner({ bg: '#2563eb', dim: '#e3ecff', panel: '#ffffff', bar: '#d6e3ff', dot: '#8fb0f7', soft: '#edf3ff', blue: '#2563eb', mid: '#b4cbfb', rest: '#6f9af3', hot: '#ffc53d', onhot: '#3d2b00', cursor: '#0b1536', slab: '#1a4fc9' }));
writeFileSync('banner-dark.svg', banner({ bg: '#0b1536', dim: '#b9c8ee', panel: '#2b4390', bar: '#3a56ad', dot: '#8ba6ee', soft: '#1a2c66', blue: '#8fb2ff', mid: '#6480cf', rest: '#3d56a3', hot: '#ffc53d', onhot: '#3d2b00', cursor: '#ffffff', slab: '#1a2b62' }));
