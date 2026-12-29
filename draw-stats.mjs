// Draws the four numbers. They are rounded down, so they stay true as the real ones grow. Edit them here.
import { writeFileSync } from 'node:fs';
const STATS = [['1,000+', 'GitHub stars'], ['590+', 'Forks'], ['330+', 'Followers'], ['35,000+', 'Profile visits']];
const SANS = `font-family="Geist,Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"`;
// Each icon is drawn around 0,0 and is about 64 wide.
const icons = c => [
  `<path class="star" d="M0-32L9.400-11 32-9 15 6.500 20 29 0 17-20 29-15 6.500-32-9-9.400-11Z" fill="${c.hot}" stroke="${c.hot}" stroke-width="5" stroke-linejoin="round"/>`,
  `<path d="M-20-20V-8Q-20 4-8 4H8Q20 4 20-8V-20M0 4V22" fill="none" stroke="${c.soft}" stroke-width="7"/><circle cx="0" cy="22" r="10" fill="${c.blue}"/><circle class="f1" cx="-20" cy="-22" r="10" fill="${c.blue}"/><circle class="f2" cx="20" cy="-22" r="10" fill="${c.blue}"/>`,
  `<g class="p2"><circle cx="17" cy="-13" r="10" fill="${c.soft}"/><path d="M4 24a16 20 0 0 1 32 0Z" fill="${c.soft}"/></g><g class="p1"><circle cx="-9" cy="-16" r="13" fill="${c.blue}"/><path d="M-32 28a23 26 0 0 1 46 0Z" fill="${c.blue}"/></g>`,
  `<path d="M-34 0Q0-44 34 0Q0 44-34 0Z" fill="${c.soft}"/><g class="eye"><circle r="15" fill="${c.blue}"/><circle cx="5" cy="-5" r="4.500" fill="#fff"/></g>`];
const draw = c => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 230" role="img" aria-label="${STATS.map(s => s.join(' ')).join(', ')}"><style>
*{transform-box:fill-box;transform-origin:center}
.star{animation:star 6s ease-in-out infinite}@keyframes star{0%,8%,30%,100%{transform:none}18%{transform:rotate(72deg) scale(1.150)}}
.f1,.f2{animation:pop 6s ease-in-out 1.300s infinite}.f2{animation-delay:1.600s}@keyframes pop{0%,14%,100%{transform:none}7%{transform:scale(1.350)}}
.p1,.p2{animation:hop 6s ease-in-out 2.700s infinite}.p2{animation-delay:2.900s}@keyframes hop{0%,14%,100%{transform:none}7%{transform:translateY(-8px)}}
.eye{animation:look 6s ease-in-out 4s infinite}@keyframes look{0%,26%,100%{transform:none}6%,10%{transform:translateX(-9px)}16%,20%{transform:translateX(9px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${STATS.map(([n, l], i) => `<g transform="translate(${150 + i * 300} 0)"><g transform="translate(0 50)">${icons(c)[i]}</g><text y="152" text-anchor="middle" font-size="64" font-weight="800" letter-spacing="-2" fill="${c.ink}" ${SANS}>${n}</text><text y="200" text-anchor="middle" font-size="32" font-weight="500" fill="${c.dim}" ${SANS}>${l}</text></g>`).join('\n')}
</svg>\n`;
writeFileSync('stats-light.svg', draw({ ink: '#1f2328', dim: '#59636e', blue: '#2563eb', soft: '#b4cbfb', hot: '#f5b301' }));
writeFileSync('stats-dark.svg', draw({ ink: '#f0f6fc', dim: '#9198a1', blue: '#6f9bff', soft: '#34487f', hot: '#ffc53d' }));
