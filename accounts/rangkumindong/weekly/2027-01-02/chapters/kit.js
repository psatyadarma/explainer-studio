// Rangkumin Seminggu #11 — shared helpers + drawn stickers. Load after weekly.js; set window.CHAPTER first.
const $ = (id) => document.getElementById(id);
const T = window.TIMING; window.DURATION = T.duration;
const W = (id, w, n) => K.word(id, w, n);
const P = (t, list) => list.forEach(([id, a, b, r]) => K.pop($(id), t, a, b ?? Infinity, r || 0));
const fmt = (v, d = 0) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const count = (id, t, t0, v, d = 0, dur = 1.0, pre = '', post = '') => { $(id).textContent = pre + fmt(v * K.easeOut(K.prog(t, t0, dur)), d) + post; };
const grow = (id, t, t0, k = 1, dur = 0.7) => { $(id).style.transform = `scaleX(${k * K.easeOut(K.prog(t, t0, dur))})`; };
const growY = (id, t, t0, k = 1) => { $(id).style.transform = `scaleY(${k * K.spring(t - t0, 200, 18)})`; };
const strike = (id, t, t0) => { $(id).style.transform = `rotate(-6deg) scaleX(${K.easeOut(K.prog(t, t0, 0.35))})`; };
const slide = (id, t, tr, dx = -120) => { const el = $(id), s = K.spring(t - tr + 0.05, 240, 20);
  el.style.opacity = t < tr - 0.05 ? 0 : 1; el.style.transform = `translate(-50%,-50%) translateX(${(1 - s) * dx}px) scaleX(${0.85 + 0.15 * s})`; };
const wob = (id, t, t0, amp = 8, dur = 0.5) => { $(id).style.transform += ` rotate(${amp * Math.sin(Math.PI * 2 * K.clamp((t - t0) / dur))}deg)`; };
const bump = (id, t, t0, amp = 0.12, dur = 0.45) => { $(id).style.transform += ` scale(${1 + amp * Math.sin(Math.PI * K.clamp((t - t0) / dur))})`; };
const draw = (el, t, t0, dur = 1.2) => { el.style.strokeDashoffset = 1 - K.easeInOut(K.prog(t, t0, dur)); };
(function () {
  const ch = (window.WEEK?.chapters || []).find((c) => c.n === window.CHAPTER) || {};
  $('cKick').textContent = ch.kicker || ''; $('cTitle').textContent = ch.title || ''; $('cSub').textContent = window.WEEK?.dates || '';
})();

// ---- drawn stickers (ink outline 7, flat fills) ----
const INK = '#1B2430', AC = '#FF5A36', SL = '#3E5568', HI = '#FFD23F', PA = '#E7E2D6';
const S = {
  person: (c = SL) => `<svg viewBox="0 0 64 64"><circle cx="32" cy="18" r="12" fill="${c}"/><path d="M10 60 Q10 34 32 34 Q54 34 54 60 Z" fill="${c}"/></svg>`,
  chartDown: () => `<svg viewBox="0 0 760 360"><rect x="0" y="0" width="760" height="360" rx="34" fill="#fff"/>
    <g stroke="${PA}" stroke-width="4"><path d="M40 90 H720 M40 180 H720 M40 270 H720"/></g>
    <path class="ln" d="M50 70 L130 90 L200 80 L270 130 L340 120 L410 180 L480 170 L560 240 L630 230 L700 300" fill="none" stroke="${AC}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg>`,
  chilli: () => `<svg viewBox="0 0 300 200"><path d="M60 70 Q40 40 70 30 Q90 26 96 50" fill="none" stroke="#2E8B57" stroke-width="14" stroke-linecap="round"/>
    <path d="M70 62 Q120 40 190 80 Q250 115 285 185 Q215 160 150 140 Q80 118 64 92 Q58 72 70 62 Z" fill="#E8322B" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M110 70 Q160 70 210 105" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>
    <path d="M58 72 Q70 52 92 58 Q84 76 66 86 Z" fill="#2E8B57" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></svg>`,
  eggs: () => `<svg viewBox="0 0 320 200"><rect x="10" y="110" width="300" height="80" rx="18" fill="#C9B48A" stroke="${INK}" stroke-width="7"/>
    <g fill="#FFF6E6" stroke="${INK}" stroke-width="7"><ellipse cx="70" cy="95" rx="42" ry="54"/><ellipse cx="160" cy="88" rx="42" ry="56"/><ellipse cx="250" cy="95" rx="42" ry="54"/></g>
    <path d="M10 140 H310" stroke="${INK}" stroke-width="6"/></svg>`,
  coin: (s = '$') => `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="86" fill="${HI}" stroke="${INK}" stroke-width="8"/><circle cx="100" cy="100" r="64" fill="none" stroke="${INK}" stroke-width="5" opacity=".35"/>
    <text x="100" y="128" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="${s.length > 1 ? 60 : 92}" fill="${INK}">${s}</text></svg>`,
  stairs: () => `<svg viewBox="0 0 420 260"><path d="M10 40 H110 V100 H210 V160 H310 V220 H410 V250 H10 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M60 30 L360 200" stroke="${AC}" stroke-width="14" stroke-linecap="round" stroke-dasharray="20 22"/></svg>`,
  bank: (c = SL) => `<svg viewBox="0 0 240 220"><path d="M20 70 L120 14 L220 70 Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <g fill="#fff" stroke="${INK}" stroke-width="7"><rect x="40" y="82" width="28" height="100"/><rect x="92" y="82" width="28" height="100"/><rect x="144" y="82" width="28" height="100"/><rect x="192" y="82" width="12" height="100"/></g>
    <rect x="16" y="184" width="208" height="26" rx="6" fill="${c}" stroke="${INK}" stroke-width="7"/></svg>`,
  server: (bad = false) => `<svg viewBox="0 0 220 260"><g stroke="${INK}" stroke-width="7"><rect x="20" y="14" width="180" height="70" rx="14" fill="${SL}"/><rect x="20" y="96" width="180" height="70" rx="14" fill="${SL}"/><rect x="20" y="178" width="180" height="70" rx="14" fill="${SL}"/></g>
    <g fill="${bad ? AC : '#5BD38A'}"><circle cx="165" cy="49" r="11"/><circle cx="165" cy="131" r="11"/><circle cx="165" cy="213" r="11"/></g>
    <g stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"><path d="M48 49 H118 M48 131 H118 M48 213 H118"/></g></svg>`,
  lock: (c = AC) => `<svg viewBox="0 0 200 230"><path d="M55 100 V70 A45 45 0 0 1 145 70 V100" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
    <rect x="25" y="96" width="150" height="124" rx="22" fill="${c}" stroke="${INK}" stroke-width="8"/><circle cx="100" cy="148" r="16" fill="${INK}"/><rect x="93" y="152" width="14" height="36" rx="6" fill="${INK}"/></svg>`,
  ktp: () => `<svg viewBox="0 0 320 200"><rect x="8" y="8" width="304" height="184" rx="22" fill="#7EC8E3" stroke="${INK}" stroke-width="7"/>
    <rect x="26" y="52" width="88" height="110" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="70" cy="92" r="20" fill="${SL}"/><path d="M40 160 Q40 120 70 120 Q100 120 100 160 Z" fill="${SL}"/>
    <g stroke="${INK}" stroke-width="9" stroke-linecap="round"><path d="M140 66 H284 M140 100 H260 M140 134 H284"/></g><rect x="26" y="20" width="140" height="18" rx="8" fill="${INK}" opacity=".6"/></svg>`,
  phone: (inner = '') => `<svg viewBox="0 0 180 320"><rect x="10" y="10" width="160" height="300" rx="30" fill="${INK}"/><rect x="22" y="40" width="136" height="240" rx="12" fill="#fff"/>${inner}</svg>`,
  shield: () => `<svg viewBox="0 0 200 230"><path d="M100 12 L180 42 V110 Q180 180 100 218 Q20 180 20 110 V42 Z" fill="${SL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M62 116 L90 144 L142 88" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  globe: () => `<svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="96" fill="#7EC8E3" stroke="${INK}" stroke-width="8"/>
    <path d="M60 60 Q90 50 100 80 Q80 110 110 120 Q140 130 120 170 M150 50 Q170 80 160 100 Q190 120 190 140" fill="none" stroke="#2E8B57" stroke-width="18" stroke-linecap="round"/>
    <path d="M14 110 H206 M110 14 Q60 110 110 206 M110 14 Q160 110 110 206" fill="none" stroke="${INK}" stroke-width="4" opacity=".35"/></svg>`,
  truck: (over = true) => `<svg viewBox="0 0 420 240"><g stroke="${INK}" stroke-width="7" stroke-linejoin="round">
    ${over ? `<rect x="30" y="20" width="250" height="60" rx="8" fill="#C9A26B"/><rect x="50" y="0" width="200" height="30" rx="8" fill="#8B5A3C"/>` : ''}
    <rect x="20" y="70" width="270" height="110" rx="10" fill="${AC}"/><path d="M290 100 H360 L400 140 V180 H290 Z" fill="${SL}"/><path d="M305 112 H352 L380 140 H305 Z" fill="#BFE3F2"/></g>
    <g fill="${INK}"><circle cx="80" cy="190" r="32"/><circle cx="230" cy="190" r="32"/><circle cx="345" cy="190" r="32"/></g>
    <g fill="#fff"><circle cx="80" cy="190" r="12"/><circle cx="230" cy="190" r="12"/><circle cx="345" cy="190" r="12"/></g></svg>`,
  wage: () => `<svg viewBox="0 0 240 280"><rect x="20" y="12" width="200" height="256" rx="16" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <rect x="20" y="12" width="200" height="56" rx="16" fill="${SL}"/><text x="120" y="52" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="34" fill="#fff">SLIP GAJI</text>
    <g stroke="${PA}" stroke-width="12" stroke-linecap="round"><path d="M50 104 H190 M50 140 H160 M50 176 H190"/></g><path d="M50 226 H190" stroke="${AC}" stroke-width="16" stroke-linecap="round"/></svg>`,
  card: () => `<svg viewBox="0 0 320 200"><rect x="8" y="8" width="304" height="184" rx="22" fill="#2E8B57" stroke="${INK}" stroke-width="7"/>
    <rect x="28" y="40" width="80" height="80" rx="14" fill="#fff"/><path d="M68 54 V106 M42 80 H94" stroke="#2E8B57" stroke-width="16" stroke-linecap="round"/>
    <g stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"><path d="M134 62 H280 M134 96 H250 M28 156 H280"/></g></svg>`,
  ship: () => `<svg viewBox="0 0 420 240"><path d="M20 150 H400 L360 220 H60 Z" fill="${SL}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <g stroke="${INK}" stroke-width="6"><rect x="70" y="96" width="80" height="54" fill="${AC}"/><rect x="150" y="96" width="80" height="54" fill="${HI}"/><rect x="230" y="96" width="80" height="54" fill="#2E8B57"/>
    <rect x="110" y="42" width="80" height="54" fill="#7EC8E3"/><rect x="190" y="42" width="80" height="54" fill="${AC}"/><rect x="320" y="70" width="44" height="80" fill="#fff"/></g>
    <path d="M10 232 Q60 220 110 232 T210 232 T310 232 T410 232" fill="none" stroke="#7EC8E3" stroke-width="8"/></svg>`,
  plane: () => `<svg viewBox="0 0 360 200"><path d="M30 100 Q30 80 60 80 H300 Q340 80 340 100 Q340 120 300 120 H60 Q30 120 30 100 Z" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <path d="M150 82 L210 20 H240 L210 82 Z M150 118 L210 180 H240 L210 118 Z M50 82 L40 40 H70 L95 82 Z" fill="${SL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <g fill="#7EC8E3"><circle cx="110" cy="100" r="8"/><circle cx="140" cy="100" r="8"/><circle cx="250" cy="100" r="8"/><circle cx="280" cy="100" r="8"/></g></svg>`,
  pbank: () => `<svg viewBox="0 0 260 260"><rect x="70" y="40" width="120" height="190" rx="20" fill="${SL}" stroke="${INK}" stroke-width="8"/>
    <path d="M140 80 L105 140 H135 L120 190 L160 125 H130 Z" fill="${HI}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="130" cy="135" r="118" fill="none" stroke="${AC}" stroke-width="18"/><path d="M47 52 L213 218" stroke="${AC}" stroke-width="18" stroke-linecap="round"/></svg>`,
  pump: () => `<svg viewBox="0 0 220 280"><rect x="30" y="30" width="120" height="230" rx="16" fill="${AC}" stroke="${INK}" stroke-width="8"/>
    <rect x="50" y="56" width="80" height="60" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="18" y="250" width="144" height="22" rx="6" fill="${INK}"/>
    <path d="M150 90 H180 Q196 90 196 106 V200 Q196 216 180 216" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><rect x="160" y="70" width="30" height="34" rx="6" fill="${SL}" stroke="${INK}" stroke-width="6"/></svg>`,
  bulb: () => `<svg viewBox="0 0 200 260"><path d="M100 20 A70 70 0 0 1 145 145 Q132 160 132 186 H68 Q68 160 55 145 A70 70 0 0 1 100 20 Z" fill="${HI}" stroke="${INK}" stroke-width="8"/>
    <rect x="66" y="190" width="68" height="22" rx="6" fill="${SL}" stroke="${INK}" stroke-width="6"/><rect x="74" y="214" width="52" height="22" rx="6" fill="${SL}" stroke="${INK}" stroke-width="6"/>
    <path d="M82 150 L92 100 L108 120 L118 90" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  gavel: () => `<svg viewBox="0 0 300 300"><g transform="rotate(-35 150 150)"><rect x="70" y="60" width="160" height="80" rx="18" fill="#8B5A3C" stroke="${INK}" stroke-width="8"/>
    <rect x="58" y="54" width="26" height="92" rx="8" fill="#C9A26B" stroke="${INK}" stroke-width="7"/><rect x="216" y="54" width="26" height="92" rx="8" fill="#C9A26B" stroke="${INK}" stroke-width="7"/>
    <rect x="138" y="136" width="24" height="140" rx="10" fill="#C9A26B" stroke="${INK}" stroke-width="7"/></g><rect x="150" y="250" width="140" height="34" rx="10" fill="${SL}" stroke="${INK}" stroke-width="7"/></svg>`,
  letter: () => `<svg viewBox="0 0 260 200"><rect x="10" y="20" width="240" height="170" rx="16" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M14 26 L130 112 L246 26" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="210" cy="152" r="26" fill="${AC}" stroke="${INK}" stroke-width="6"/></svg>`,
  chair: () => `<svg viewBox="0 0 200 240"><rect x="50" y="20" width="100" height="110" rx="14" fill="${SL}" stroke="${INK}" stroke-width="7"/><rect x="36" y="124" width="128" height="30" rx="10" fill="${SL}" stroke="${INK}" stroke-width="7"/>
    <path d="M52 156 V226 M148 156 V226" stroke="${INK}" stroke-width="12" stroke-linecap="round"/></svg>`,
  money: () => `<svg viewBox="0 0 240 200"><g stroke="${INK}" stroke-width="6"><rect x="30" y="140" width="80" height="34" rx="6" fill="#F28B82"/><rect x="120" y="140" width="80" height="34" rx="6" fill="#F28B82"/>
    <rect x="75" y="100" width="80" height="34" rx="6" fill="#F28B82"/><rect x="165" y="100" width="60" height="34" rx="6" fill="#F28B82"/><rect x="45" y="60" width="80" height="34" rx="6" fill="#F28B82"/><rect x="120" y="20" width="80" height="34" rx="6" fill="#F28B82"/></g></svg>`,
  bars: () => `<svg viewBox="0 0 220 220"><g stroke="${INK}" stroke-width="7"><rect x="40" y="40" width="40" height="150" rx="8" fill="#fff"/><rect x="90" y="40" width="40" height="150" rx="8" fill="#fff"/><rect x="140" y="40" width="40" height="150" rx="8" fill="#fff"/></g>
    <rect x="20" y="20" width="180" height="186" rx="18" fill="none" stroke="${INK}" stroke-width="10"/></svg>`,
  firework: (a = HI, b = AC) => `<svg viewBox="0 0 300 300"><g stroke="${a}" stroke-width="12" stroke-linecap="round"><path d="M150 150 L150 40 M150 150 L245 95 M150 150 L245 205 M150 150 L150 260 M150 150 L55 205 M150 150 L55 95"/></g>
    <g stroke="${b}" stroke-width="10" stroke-linecap="round"><path d="M150 150 L208 50 M150 150 L262 150 M150 150 L208 250 M150 150 L92 250 M150 150 L38 150 M150 150 L92 50"/></g></svg>`,
  cloud: () => `<svg viewBox="0 0 300 220"><path d="M70 130 A50 50 0 0 1 90 40 A64 64 0 0 1 210 50 A46 46 0 0 1 240 130 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <g stroke="#3C8DDB" stroke-width="10" stroke-linecap="round"><path d="M100 160 L90 190 M150 160 L140 200 M200 160 L190 190"/></g></svg>`,
  drone: () => `<svg viewBox="0 0 260 140"><rect x="90" y="60" width="80" height="40" rx="12" fill="${SL}" stroke="${INK}" stroke-width="7"/><path d="M90 74 L40 50 M170 74 L220 50" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <g fill="#fff" stroke="${INK}" stroke-width="6"><ellipse cx="40" cy="44" rx="36" ry="9"/><ellipse cx="220" cy="44" rx="36" ry="9"/></g><circle cx="130" cy="110" r="10" fill="${HI}" stroke="${INK}" stroke-width="5"/></svg>`,
  bus: () => `<svg viewBox="0 0 420 220"><rect x="14" y="20" width="390" height="150" rx="26" fill="#2F6FD6" stroke="${INK}" stroke-width="8"/>
    <g fill="#BFE3F2" stroke="${INK}" stroke-width="6"><rect x="40" y="44" width="70" height="56" rx="8"/><rect x="124" y="44" width="70" height="56" rx="8"/><rect x="208" y="44" width="70" height="56" rx="8"/><rect x="300" y="44" width="80" height="90" rx="8"/></g>
    <path d="M14 126 H290" stroke="${HI}" stroke-width="12"/><g fill="${INK}"><circle cx="90" cy="176" r="28"/><circle cx="320" cy="176" r="28"/></g><g fill="#fff"><circle cx="90" cy="176" r="10"/><circle cx="320" cy="176" r="10"/></g></svg>`,
  car: () => `<svg viewBox="0 0 300 170"><path d="M20 110 Q20 80 50 78 L90 30 H200 L250 78 Q284 82 284 110 V130 H20 Z" fill="${AC}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M100 42 H150 V78 H72 Z M162 42 H196 L234 78 H162 Z" fill="#BFE3F2" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><g fill="${INK}"><circle cx="80" cy="134" r="26"/><circle cx="226" cy="134" r="26"/></g></svg>`,
  laptop: () => `<svg viewBox="0 0 300 220"><rect x="50" y="20" width="200" height="140" rx="12" fill="${SL}" stroke="${INK}" stroke-width="7"/><rect x="66" y="36" width="168" height="108" rx="6" fill="#BFE3F2"/>
    <path d="M14 170 H286 L270 200 H30 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M90 70 H180 M90 96 H210 M90 122 H150" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg>`,
  rock: () => `<svg viewBox="0 0 260 200"><path d="M30 160 L60 80 L120 50 L190 70 L235 130 L210 180 H60 Z" fill="${SL}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M120 50 L130 120 L60 80 M130 120 L235 130 M130 120 L120 180" fill="none" stroke="${INK}" stroke-width="5" opacity=".5"/><g fill="${HI}"><circle cx="160" cy="100" r="9"/><circle cx="96" cy="140" r="7"/></g></svg>`,
  hospital: () => `<svg viewBox="0 0 260 240"><rect x="30" y="50" width="200" height="176" rx="12" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="100" y="16" width="60" height="50" rx="8" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <path d="M130 24 V58 M113 41 H147" stroke="${AC}" stroke-width="12" stroke-linecap="round"/><g fill="#BFE3F2" stroke="${INK}" stroke-width="5"><rect x="56" y="84" width="44" height="40" rx="6"/><rect x="160" y="84" width="44" height="40" rx="6"/><rect x="56" y="146" width="44" height="40" rx="6"/><rect x="160" y="146" width="44" height="40" rx="6"/></g>
    <rect x="110" y="160" width="40" height="66" fill="${SL}" stroke="${INK}" stroke-width="6"/></svg>`,
  arrow: (c = AC) => `<svg class="arrowR" viewBox="0 0 120 80"><path d="M10 40 H90 M65 12 L95 40 L65 68" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
const put = (id, svg) => { $(id).innerHTML = svg; };
// any element with data-s="name[:arg]" gets that sticker
document.querySelectorAll('[data-s]').forEach((el) => { const [n, a] = el.dataset.s.split(':'); el.innerHTML = S[n](a); });
