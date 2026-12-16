// 記事内に差し込むおばけと線の挿絵（46点・各話2点）。
// LayerScene.svelte・HomePage.svelte と同じおばけの輪郭と content.css のクラスだけを使い、
// ライト／ダークモードと 320px 幅での表示崩れなしを自動で保つ。

const GHOST_BODY =
  'M22 78C21 55 24 30 38 20 47 13 60 14 66 24 71 33 70 46 73 56 76 66 81 72 86 76 88 78 87 80 84 81 79 83 74 83 70 82 66 81 64 84 63 87 62 90 58 90 54 89 48 87 42 86 37 88 32 90 26 89 23 85 22 83 22 81 22 78Z';
const GHOST_MOUTH =
  'M43.5 46.5Q48.5 47.8 53 47.2 53.2 53 48.3 53.6 43.8 53.3 43.5 46.5Z';
const GHOST_HAND =
  'M80 34c6-4 11 0 10 6-1 5-7 7-11 3-3-3-2-7 1-9Z';
const GHOST_PAW =
  'M30.5 63.5C34 61 38.5 62.5 39 66.5 39.5 70.5 35.5 73 32 72 28.5 71 27.5 66 30.5 63.5Z';

// 各話のおばけに衣装・表情を付け、全話同じ見た目にならないようにする。
// 座標はおばけ本体（GHOST_BODY）のローカル座標。mid は目の下、front は最前面に描く。
const NS = ' vector-effect="non-scaling-stroke"';
const EYE = 'fill="var(--ghost-eye)"';
const ELINE = `fill="none" stroke="var(--ghost-eye)" stroke-width="2" stroke-linecap="round"${NS}`;
const WEAR = {
  sunglasses: { front: `<path ${EYE} d="M32 32h14v7a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6zM50 33h14v7a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z"/><path ${ELINE} d="M46 35q2-2 4 0M32 33l-6-2"/>` },
  tophat: { front: `<rect class="ac"${NS} x="40" y="-8" width="26" height="22" rx="2" transform="rotate(-6 53 6)"/><rect class="hl"${NS} x="40.5" y="8" width="25" height="4" transform="rotate(-6 53 10)"/><rect class="ac"${NS} x="32" y="14" width="42" height="5" rx="2.5" transform="rotate(-6 53 16)"/>` },
  sweat: { eyes: 'wide', front: `<path class="hl"${NS} d="M72 20q5 7 0 10.5q-5-3.5 0-10.5z"/>` },
  hood: { front: `<path class="ac"${NS} d="M27 44C24 22 38 9 53 10 68 11 75 26 72 46 67 33 60 26 50 26 40 26 32 32 27 44Z"/>` },
  cap: { front: `<path class="ac"${NS} d="M35 25a18 13 0 0 1 35 0z"/><path class="ac"${NS} d="M68 24q12-1 17 4h-17z"/><circle class="af" cx="52" cy="12.5" r="2"/>` },
  bowtie: { front: `<path class="ac"${NS} d="M41 55l11 6-11 6zM63 55l-11 6 11 6z"/><circle class="af" cx="52" cy="61" r="3"/>` },
  ninja: { mid: `<path class="ac"${NS} d="M30 30q22-6 41 0l1 13q-21-5-43 0z"/><path class="ac"${NS} d="M30 33l-12-6 2 8-8 2 18 1"/>` },
  deerstalker: { eyes: 'dot', front: `<path class="ac"${NS} d="M33 25q2-16 20-16t19 17q-19-6-39-1z"/><path class="ac"${NS} d="M33 25l-7 4 9 0zM72 26l8 3-9 1z"/><path class="nl"${NS} d="M52 9v4"/>` },
  hardhat: { front: `<path class="ac"${NS} d="M33 26a20 16 0 0 1 39 0z"/><rect class="ac"${NS} x="29" y="24" width="47" height="5" rx="2.5"/><circle class="hl"${NS} cx="52" cy="18" r="4"/>` },
  antenna: { eyes: 'dot', front: `<path class="al"${NS} d="M53 15l2-12"/><circle class="af" cx="55.5" cy="2" r="3.5"/><path class="al"${NS} d="M62 4q4 3 0 7M48 3q-4 4 0 7"/>` },
  plaster: { eyes: 'wide', front: `<rect class="nf"${NS} x="50" y="16" width="20" height="7" rx="3" transform="rotate(35 60 19.5)"/><rect class="nf"${NS} x="50" y="16" width="20" height="7" rx="3" transform="rotate(-35 60 19.5)"/>` },
  tulip: { front: `<path class="nl"${NS} d="M52 14q-1-6 2-11"/><path class="nl"${NS} d="M53 9q5-4 8-1-4 3-8 1z"/><path class="ac"${NS} d="M47-10q2 9 7 9t6-9l-3 3-3-5-3 5z"/>` },
  party: { front: `<path class="ac"${NS} d="M42 19l11-26 13 27z"/><path class="nl"${NS} d="M46 11l15 1M49 3l9 1"/><circle class="af" cx="53" cy="-8" r="3.5"/>` },
  mortarboard: { front: `<path class="ac"${NS} d="M40 18v6q13 5 26 0v-6z"/><path class="ac"${NS} d="M29 14l24-9 24 9-24 8z"/><path class="al"${NS} d="M53 13l18 3v11"/><circle class="af" cx="71" cy="28" r="2.5"/>` },
  sprout: { eyes: 'happy', front: `<path class="nl"${NS} d="M52 14v-10"/><path class="ac"${NS} d="M52 6q-10 2-13-7 10-1 13 7zM52 4q8-8 15-3-7 7-15 3z"/>` },
  horns: { front: `<path class="ac"${NS} d="M38 22q-8-7-4-17 5 8 10 12z"/><path class="ac"${NS} d="M61 18q6-8 3-17-6 6-8 13z"/>` },
  glasses: { front: `<circle ${ELINE} cx="40" cy="37" r="7.5"/><circle ${ELINE} cx="55.5" cy="39" r="7.5"/><path ${ELINE} d="M47.5 37.5h0.5M32.5 36l-6-2"/>` },
  monocle: { front: `<circle fill="none" stroke="var(--color-secondary)" stroke-width="2.2"${NS} cx="55" cy="39" r="7.5"/><path class="al"${NS} d="M61 44q4 10-2 18"/>` },
  crown: { front: `<path class="ac"${NS} d="M38 21l-3-15 9 7 8-12 8 12 9-7-3 15q-14-4-28 0z"/><circle class="af" cx="44" cy="13" r="1.8"/><circle class="af" cx="52" cy="8" r="2"/><circle class="af" cx="60" cy="13" r="1.8"/>` },
  scarf: { eyes: 'happy', front: `<path class="ac"${NS} d="M27 54q25 9 47 1l2 8q-25 9-50-1z"/><path class="ac"${NS} d="M33 58l-14 14 8 2 12-12z"/>` },
  ribbon: { front: `<path class="ac"${NS} d="M62 20l-12-8v14zM62 20l12-10 1 16z"/><circle class="af" cx="62" cy="20" r="3"/>` },
  halo: { eyes: 'happy', front: `<ellipse fill="none" stroke="var(--color-secondary)" stroke-width="2.5"${NS} cx="52" cy="2" rx="15" ry="4.5"/>` },
  headphones: { front: `<path fill="none" stroke="var(--ghost-line)" stroke-width="3.5"${NS} d="M27 38Q26 10 52 9 76 10 73 40"/><rect class="ac"${NS} x="21" y="31" width="10" height="16" rx="5"/><rect class="ac"${NS} x="69" y="33" width="10" height="16" rx="5"/>` },
};

const ARTICLE_WEAR = {
  scam: 'sunglasses', ceo: 'tophat', price: 'sweat', satoshi: 'hood', fee: 'cap', value: 'bowtie',
  hack: 'ninja', crime: 'deerstalker', energy: 'hardhat', ai: 'antenna', ban: 'plaster', tulip: 'tulip',
  reward: 'party', limit: 'mortarboard', infinite: 'sprout', 51: 'horns', quantum: 'glasses',
  money: 'monocle', nation: 'crown', freedom: 'scarf', fair: 'ribbon', death: 'halo', future: 'headphones',
};

let currentWear = null;

function ghostEyes(style, eyeDx) {
  const t = `transform="translate(${eyeDx} 0)"`;
  if (style === 'dot') {
    return `<g ${t}><circle class="ge" cx="40" cy="37" r="3"/><circle class="ge" cx="55" cy="39" r="3"/></g>`;
  }
  if (style === 'happy') {
    return `<g ${t}><path fill="none" stroke="var(--ghost-eye)" stroke-width="2.8" stroke-linecap="round" d="M35.5 38q4.5-6 9 0M50.5 40q4.5-6 9 0"/></g>`;
  }
  if (style === 'wide') {
    return `<g ${t}><ellipse class="ge" cx="40" cy="36" rx="5" ry="6.5" transform="rotate(-10 40 36)"/><ellipse class="ge" cx="55" cy="38" rx="4.8" ry="6.5" transform="rotate(8 55 38)"/><circle fill="var(--ghost)" cx="41.5" cy="33.5" r="1.5"/><circle fill="var(--ghost)" cx="56.5" cy="35.5" r="1.5"/></g>`;
  }
  return `<g ${t}><ellipse class="ge" cx="40" cy="37" rx="4" ry="5" transform="rotate(-10 40 37)"/><ellipse class="ge" cx="55" cy="39" rx="3.8" ry="5" transform="rotate(8 55 39)"/></g>`;
}

function shadow(cx, cy = 101, rx = 20) {
  return `<ellipse class="sh" cx="${cx}" cy="${cy}" rx="${rx}" ry="3"/>`;
}

function ghost(x, y, s = 0.6, opts = {}) {
  const {
    flip = false,
    look = false,
    hand = false,
    float = true,
    d2 = false,
    mouth = 'o',
    eyeDx = 0,
  } = opts;
  const tx = flip ? `translate(${(x + 108 * s).toFixed(1)} ${y}) scale(${-s} ${s})` : `translate(${x} ${y}) scale(${s})`;
  const wear = WEAR[opts.wear ?? currentWear] ?? {};
  const eyes = ghostEyes(opts.eyes ?? wear.eyes, eyeDx);
  let mouthMarkup = '';
  if (mouth === 'o') {
    mouthMarkup = `<path class="ge" transform="translate(${eyeDx} 0)" d="${GHOST_MOUTH}"/>`;
  } else if (mouth === 'smile') {
    mouthMarkup = `<path fill="none" stroke="var(--ghost-eye)" stroke-width="2.6" stroke-linecap="round" transform="translate(${eyeDx} 0)" d="M43 48q5 4 10 0"/>`;
  } else if (mouth === 'flat') {
    mouthMarkup = `<path fill="none" stroke="var(--ghost-eye)" stroke-width="2.6" stroke-linecap="round" transform="translate(${eyeDx} 0)" d="M44 49h9"/>`;
  }
  const inner = `<g transform="${tx}"><path class="gb" d="${GHOST_BODY}"/>${wear.mid ?? ''}${
    look ? `<g class="look">${eyes}</g>` : eyes
  }${mouthMarkup}${hand ? `<path class="gb" d="${GHOST_HAND}"/>` : ''}${wear.front ?? ''}</g>`;
  if (!float) return inner;
  return `<g class="float${d2 ? ' d2' : ''}">${inner}</g>`;
}

function paw(cx, cy, deg = 0, s = 0.65) {
  return `<path class="gb" d="${GHOST_PAW}" transform="translate(${cx} ${cy}) rotate(${deg}) scale(${s}) translate(-33.5 -67)"/>`;
}

// ₿ を文字グリフではなくベクター線で描き、フォント差での崩れを防ぐ。
function btcCoin(cx, cy, r = 18, innerHighlight = true) {
  const k = r / 30;
  const ring = innerHighlight ? `<circle class="hl" cx="${cx}" cy="${cy}" r="${(r * 0.7).toFixed(1)}"/>` : '';
  return `<circle class="ac" cx="${cx}" cy="${cy}" r="${r}"/>${ring}<g transform="translate(${cx} ${cy}) scale(${k.toFixed(3)})"><path class="al" d="M-6-12v25M-8-12h9a6 6 0 0 1 0 12h-9M-8 0h10a6.5 6.5 0 0 1 0 13h-10M-3.5-16v4M1.5-16v4M-3.5 13v4M1.5 13v4"/></g>`;
}

function sparkle(cx, cy, r = 4.5, d2 = false) {
  const s = r * 0.31;
  return `<path class="af tw${d2 ? ' d2' : ''}" d="M${cx} ${(cy - r).toFixed(1)}l${s.toFixed(2)} ${(r - s).toFixed(2)} ${(r - s).toFixed(2)} ${s.toFixed(2)}-${(r - s).toFixed(2)} ${s.toFixed(2)}-${s.toFixed(2)} ${(r - s).toFixed(2)}-${s.toFixed(2)}-${(r - s).toFixed(2)}-${(r - s).toFixed(2)}-${s.toFixed(2)} ${(r - s).toFixed(2)}-${s.toFixed(2)}z"/>`;
}

function magnifier(cx, cy, r = 11, dx = -8, dy = 8, d2 = false) {
  const hx1 = (cx + Math.sign(dx || -1) * r * 0.72).toFixed(1);
  const hy1 = (cy + Math.sign(dy || 1) * r * 0.72).toFixed(1);
  const hx2 = (cx + dx + Math.sign(dx || -1) * r * 0.72).toFixed(1);
  const hy2 = (cy + dy + Math.sign(dy || 1) * r * 0.72).toFixed(1);
  return `<g class="float${d2 ? ' d2' : ''}"><path class="al k" d="M${hx1} ${hy1}L${hx2} ${hy2}"/><circle class="hl" cx="${cx}" cy="${cy}" r="${r}"/><path class="nl" d="M${cx - 4} ${cy - 3}a6 6 0 0 1 5-3"/></g>`;
}

function lock(cx, cy, w = 24, h = 18, open = false, accent = true) {
  const x = cx - w / 2;
  const y = cy - h / 2 + 4;
  const r = Math.round(w * 0.28);
  const shackle = open
    ? `<path class="al" d="M${cx - r} ${y}v-6a${r} ${r} 0 0 1 ${r * 2 - 1}-2"/>`
    : `<path class="al" d="M${cx - r} ${y}v-6a${r} ${r} 0 0 1 ${r * 2} 0v6"/>`;
  const cls = accent ? 'ac' : 'nf';
  return `${shackle}<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><circle class="af" cx="${cx}" cy="${y + h * 0.45}" r="2.5"/><path class="al" d="M${cx} ${y + h * 0.52}v4"/>`;
}

function keyIcon(cx, cy, rot = 0, len = 24) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})"><circle class="ac" r="7"/><circle class="hl" r="2.8"/><path class="al k" d="M0 7v${len}M0 ${7 + len - 6}h6M0 ${7 + len - 1}h4.5"/></g>`;
}

function block(x, y, w = 22, h = 22, accent = true) {
  const cls = accent ? 'ac' : 'nf';
  const lx1 = x + 5;
  const lw = Math.max(6, w - 10);
  return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><path class="nl" d="M${lx1} ${y + 8}h${lw}M${lx1} ${y + 14}h${Math.round(lw * 0.65)}"/>`;
}

function cloud(cx, cy, s = 0.85) {
  return `<path class="nf" transform="translate(${cx} ${cy}) scale(${s})" d="M-18 6a8 8 0 0 1 4-14 11 11 0 0 1 21-3 9 9 0 0 1 11 12 6 6 0 0 1-2 5z"/>`;
}

const SCENES = {
  // 1. scam
  'scam-intro': () => [
    shadow(52, 100, 22),
    shadow(162, 100, 34),
    ghost(18, 42, 0.62, { hand: true }),
    '<path class="ac" d="M126 52l34-16v38l-34-16z"/>',
    '<rect class="nf" x="116" y="48" width="12" height="14" rx="3"/>',
    '<path class="al k" d="M122 62l4 16"/>',
    '<path class="al" d="M168 42l10-6M170 55h12M168 68l10 6"/>',
    btcCoin(198, 54, 17),
    '<text class="qm tw" x="92" y="34">!</text>',
    sparkle(216, 26, 4.5, true),
  ].join(''),

  'scam-quiz': () => [
    shadow(62, 100, 24),
    shadow(166, 100, 34),
    '<rect class="nf" x="116" y="24" width="96" height="54" rx="10"/>',
    '<path class="nf" d="M132 78l-10 12 20-12"/>',
    '<path class="nl" d="M130 40h46M130 51h58M130 62h38"/>',
    '<circle class="ac" cx="204" cy="30" r="11"/>',
    '<text class="qm" x="200" y="36">!</text>',
    ghost(26, 42, 0.62, { look: true, hand: true }),
    magnifier(106, 48, 12, -10, 10),
    sparkle(98, 22, 4),
  ].join(''),

  // 2. ceo
  'ceo-search': () => [
    shadow(66, 101, 24),
    shadow(168, 101, 36),
    '<rect class="nf nl dash" x="128" y="22" width="76" height="72" rx="6"/>',
    '<path class="nl dash" d="M142 36h12v12h-12zM176 36h12v12h-12zM142 56h12v12h-12zM176 56h12v12h-12zM158 72h16v22h-16z"/>',
    '<text class="qm tw" x="160" y="56">?</text>',
    ghost(32, 42, 0.62, { look: true, hand: true }),
    magnifier(106, 48, 12, -10, 10),
    sparkle(114, 22, 4, true),
  ].join(''),

  'ceo-roles': () => [
    shadow(46, 101, 20),
    shadow(168, 101, 42),
    '<path class="al" d="M124 44l38-18 42 20-18 36-50-4zM124 44l62 38M162 26l-26 52"/>',
    '<circle class="ac" cx="124" cy="44" r="8"/><circle class="ac" cx="162" cy="26" r="8"/><circle class="ac" cx="204" cy="46" r="8"/><circle class="ac" cx="186" cy="82" r="8"/><circle class="ac" cx="136" cy="78" r="8"/>',
    '<rect class="nf" x="78" y="56" width="28" height="34" rx="4"/>',
    '<path class="nl" d="M84 65h16M84 72h16M84 79h11"/>',
    ghost(16, 42, 0.6, { mouth: 'smile', hand: true }),
    sparkle(216, 22, 4.5),
  ].join(''),

  // 3. price
  'price-intro': () => [
    shadow(52, 101, 22),
    shadow(162, 101, 38),
    '<rect class="nf" x="114" y="24" width="100" height="64" rx="8"/>',
    '<path class="nl" d="M126 74h76"/>',
    '<path class="al" d="M126 66l18-16 14 10 20-22 22 14"/>',
    '<circle class="af" cx="200" cy="52" r="3.5"/>',
    '<path class="ac" d="M104 22h30l10 11-10 11h-30z"/>',
    '<circle class="hl" cx="112" cy="33" r="3"/>',
    '<text class="tx" x="127" y="37">?</text>',
    ghost(20, 42, 0.62, { look: true }),
    '<text class="qm tw d2" x="86" y="34">?</text>',
  ].join(''),

  'price-match': () => [
    shadow(130, 102, 54),
    '<path class="nl" d="M130 34v62M106 96h48"/>',
    '<path class="al k" d="M74 44l112-8"/>',
    '<circle class="ac" cx="130" cy="40" r="5"/>',
    '<path class="nl" d="M74 44l-14 26h28zM186 36l-14 26h28z"/>',
    '<rect class="nf" x="54" y="70" width="40" height="16" rx="4"/><text class="tx" x="74" y="82">A</text>',
    '<rect class="nf" x="166" y="62" width="40" height="16" rx="4"/><text class="tx" x="186" y="74">B</text>',
    btcCoin(130, 19, 10, false),
    ghost(18, 44, 0.56, { mouth: 'smile', hand: true }),
    sparkle(210, 24, 4.5),
  ].join(''),

  // 4. satoshi
  'satoshi-intro': () => [
    shadow(50, 101, 18),
    shadow(162, 101, 36),
    btcCoin(162, 54, 38),
    ghost(22, 48, 0.55, { look: true }),
    '<text class="qm tw" x="92" y="38">?</text>',
    '<text class="qm tw d2" x="108" y="26">?</text>',
    sparkle(212, 22, 4.5),
  ].join(''),

  'satoshi-slice': () => [
    shadow(56, 101, 22),
    shadow(162, 101, 36),
    '<ellipse class="nf" cx="164" cy="84" rx="44" ry="11"/>',
    '<path class="ac" d="M164 76l-34-18a38 38 0 0 1 68 0z"/>',
    '<path class="hl" d="M164 76l-24-12a26 26 0 0 1 48 0z"/>',
    '<circle class="af" cx="164" cy="48" r="5"/>',
    '<g class="float d2">',
    btcCoin(164, 24, 11, false),
    '</g>',
    ghost(26, 42, 0.62, { mouth: 'smile', hand: true }),
    sparkle(114, 30, 4.5),
    sparkle(210, 34, 4, true),
  ].join(''),

  // 5. fee
  'fee-intro': () => [
    shadow(56, 101, 22),
    shadow(164, 101, 30),
    '<path class="nf" d="M126 18h76v76l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5z"/>',
    '<path class="nl" d="M138 32h52M138 42h38"/>',
    '<rect class="ac" x="136" y="52" width="56" height="14" rx="3"/>',
    '<path class="nl" d="M138 76h46"/>',
    ghost(24, 42, 0.62, { look: true }),
    '<text class="qm tw" x="98" y="36">?</text>',
    sparkle(212, 24, 4),
  ].join(''),

  'fee-two-ways': () => [
    shadow(48, 101, 24),
    shadow(124, 101, 18),
    shadow(196, 101, 24),
    '<rect class="nf" x="22" y="28" width="52" height="66" rx="5"/>',
    '<rect class="ac" x="30" y="38" width="36" height="20" rx="3"/>',
    '<path class="nl" d="M38 70h20M38 80h20"/>',
    '<path class="al" d="M78 52h18"/>',
    ghost(94, 42, 0.58, { mouth: 'smile', hand: true }),
    '<path class="al" d="M150 56h18m-5-5 5 5-5 5"/>',
    block(174, 44, 24, 24, true),
    block(202, 44, 22, 24, false),
    '<path class="al" d="M198 56h4"/>',
    btcCoin(186, 26, 10, false),
    sparkle(216, 22, 4),
  ].join(''),

  // 6. value
  'value-pizza': () => [
    shadow(54, 101, 22),
    shadow(172, 101, 34),
    '<path class="ac" d="M142 80l32-52 32 52z"/>',
    '<path class="hl" d="M148 76l26-40 26 40z"/>',
    '<circle class="af" cx="174" cy="54" r="3.5"/><circle class="af" cx="164" cy="68" r="3.5"/><circle class="af" cx="184" cy="68" r="3.5"/>',
    '<path class="al steam" d="M160 22q-4-6 0-12"/><path class="al steam d2" d="M184 20q-4-6 0-12"/>',
    ghost(22, 42, 0.62, { mouth: 'smile', hand: true }),
    '<path class="al" d="M98 54h28m-6-5 6 5-6 5"/>',
    btcCoin(110, 36, 11, false),
    sparkle(214, 34, 4.5),
  ].join(''),

  'value-gold': () => [
    shadow(120, 102, 48),
    '<path class="nl" d="M120 34v62M98 96h44"/>',
    '<path class="al k" d="M62 46h116"/>',
    '<circle class="ac" cx="120" cy="46" r="5"/>',
    '<path class="nl" d="M62 46l-14 26h28zM178 46l-14 26h28z"/>',
    '<path class="ac" d="M46 72h32l-4-11h-24z"/>',
    btcCoin(178, 63, 12, false),
    ghost(92, 46, 0.52, { look: true }),
    sparkle(36, 30, 4),
    sparkle(206, 28, 4, true),
  ].join(''),

  // 7. hack
  'hack-intro': () => [
    shadow(52, 101, 22),
    shadow(162, 101, 38),
    '<path class="nl" d="M148 16l10 10M174 16l-10 10"/>',
    '<rect class="nf" x="116" y="26" width="92" height="58" rx="8"/>',
    '<rect class="ac" x="128" y="34" width="68" height="36" rx="4"/>',
    '<path class="al" d="M150 40l12 12-8 7 12 8"/>',
    '<path class="nl" d="M148 84l-6 12M176 84l6 12"/>',
    ghost(20, 42, 0.62, { hand: true }),
    '<text class="qm tw" x="92" y="34">!</text>',
  ].join(''),

  'hack-key': () => [
    shadow(56, 101, 22),
    shadow(168, 101, 40),
    '<path class="ac" d="M108 26l26 8v22c0 16-11 27-26 34-15-7-26-18-26-34V34z"/>',
    keyIcon(108, 46, 0, 20),
    block(150, 46, 20, 20, true),
    '<path class="al" d="M170 56h10"/>',
    block(180, 46, 20, 20, true),
    '<path class="al" d="M200 56h10"/>',
    block(210, 46, 18, 20, false),
    ghost(22, 42, 0.6, { mouth: 'smile' }),
    sparkle(136, 22, 4.5),
  ].join(''),

  // 8. crime
  'crime-intro': () => [
    shadow(58, 101, 22),
    shadow(166, 101, 36),
    ghost(26, 42, 0.62, { look: true }),
    '<path class="ac" d="M36 42h44l-5-13H41zM28 42h60v5H28z"/>',
    '<rect class="nf" x="128" y="26" width="84" height="66" rx="6"/>',
    '<path class="nl" d="M140 42h42M140 54h56M140 66h46M140 78h32"/>',
    '<path class="al dash" d="M96 76c14-12 22-8 34-18"/>',
    btcCoin(194, 42, 11, false),
    '<text class="qm tw" x="106" y="36">?</text>',
  ].join(''),

  'crime-trace': () => [
    shadow(54, 101, 22),
    shadow(166, 101, 42),
    ghost(22, 42, 0.6, { hand: true }),
    magnifier(92, 48, 11, -8, 8),
    '<path class="al dash" d="M108 52h24m16 0h22m16 0h12"/>',
    btcCoin(140, 52, 9, false),
    btcCoin(178, 52, 9, false),
    lock(210, 54, 22, 18, false, true),
    sparkle(194, 26, 4.5),
  ].join(''),

  // 9. energy
  'energy-intro': () => [
    shadow(54, 101, 22),
    shadow(164, 101, 34),
    '<circle class="nf" cx="164" cy="54" r="34"/>',
    '<circle class="ac" cx="164" cy="54" r="24"/>',
    '<path class="af" d="M168 35l-13 20h10l-6 18 16-23h-10l6-15z"/>',
    ghost(22, 42, 0.62, { look: true }),
    '<text class="qm tw" x="98" y="34">?</text>',
    sparkle(208, 24, 4.5, true),
  ].join(''),

  'energy-power': () => [
    shadow(46, 101, 20),
    shadow(134, 101, 24),
    shadow(196, 101, 24),
    '<path class="nl" d="M46 96V42"/>',
    '<path class="al" d="M46 42l-16-10M46 42l16-8M46 42v18"/>',
    '<circle class="ac" cx="46" cy="42" r="4"/>',
    '<path class="ac" d="M72 80h36l6 14H66z"/>',
    '<path class="nl" d="M82 80l2 14M98 80l-2 14M70 87h40"/>',
    '<path class="al" d="M118 60h18m-5-5 5 5-5 5"/>',
    block(142, 44, 28, 28, true),
    btcCoin(156, 30, 10, false),
    ghost(178, 44, 0.58, { mouth: 'smile', flip: true }),
    sparkle(216, 26, 4),
  ].join(''),

  // 10. ai
  'ai-intro': () => [
    shadow(44, 101, 18),
    shadow(120, 101, 20),
    shadow(196, 101, 18),
    '<rect class="nf" x="24" y="34" width="38" height="38" rx="6"/>',
    '<path class="nl" d="M34 26v8M52 26v8M34 72v8M52 72v8M16 46h8M16 60h8M62 46h8M62 60h8"/>',
    '<text class="tx" x="43" y="57">AI</text>',
    '<path class="al" d="M76 52h18M146 52h18"/>',
    '<circle class="ac" cx="120" cy="30" r="10"/><path class="af" d="M122 22l-5 9h4l-2 7 6-9h-4l2-7z"/>',
    ghost(90, 44, 0.56, { look: true }),
    btcCoin(196, 53, 18),
    '<text class="qm tw" x="152" y="34">?</text>',
  ].join(''),

  'ai-migrate': () => [
    shadow(46, 101, 20),
    shadow(190, 101, 28),
    '<path class="nl" d="M196 96V42"/>',
    '<path class="al" d="M196 42l-16-10M196 42l16-8M196 42v18"/>',
    '<circle class="ac" cx="196" cy="42" r="4"/>',
    '<path class="al dash" d="M82 64c28-24 62-24 88-2"/>',
    '<path class="al" d="M164 56l7 7-9 1"/>',
    ghost(22, 44, 0.58, { hand: true }),
    block(62, 62, 20, 20, true),
    '<circle class="hl" cx="132" cy="24" r="10"/><path class="al" d="M132 19v5l4 3"/>',
    sparkle(216, 22, 4),
  ].join(''),

  // 11. ban
  'ban-intro': () => [
    shadow(52, 101, 22),
    shadow(162, 101, 34),
    ghost(20, 42, 0.62, { look: true }),
    btcCoin(178, 54, 24),
    '<circle class="hl" cx="136" cy="54" r="18"/>',
    '<path class="al k" d="M124 42l24 24M148 42l-24 24"/>',
    '<text class="qm tw" x="96" y="32">?</text>',
  ].join(''),

  'ban-shift': () => [
    shadow(46, 101, 20),
    shadow(158, 101, 44),
    '<circle class="nf" cx="158" cy="56" r="38"/>',
    '<ellipse class="nl" cx="158" cy="56" rx="18" ry="38"/>',
    '<path class="nl" d="M120 56h76"/>',
    '<circle class="hl" cx="136" cy="46" r="8"/><path class="al" d="M132 42l8 8M140 42l-8 8"/>',
    '<circle class="ac" cx="176" cy="36" r="7"/><circle class="ac" cx="182" cy="66" r="7"/><circle class="ac" cx="148" cy="76" r="7"/>',
    '<path class="al" d="M144 38c10-12 22-12 28-6"/>',
    ghost(18, 42, 0.6, { mouth: 'smile', hand: true }),
    sparkle(208, 26, 4.5),
  ].join(''),

  // 12. tulip
  'tulip-intro': () => [
    shadow(52, 101, 22),
    shadow(164, 101, 34),
    '<path class="al" d="M148 92V54"/>',
    '<path class="ac" d="M148 56c-12-2-16-14-12-28l8 8 4-10 4 10 8-8c4 14 0 26-12 28z"/>',
    '<path class="al" d="M174 82l14-48 10 50h14"/>',
    '<path class="nl" d="M172 86h44"/>',
    ghost(22, 42, 0.62, { look: true }),
    '<text class="qm tw" x="96" y="34">?</text>',
    sparkle(208, 24, 4),
  ].join(''),

  'tulip-waves': () => [
    shadow(130, 102, 56),
    '<path class="al" d="M26 78q22-18 44 0t44-10 44 8 44-16"/>',
    '<g class="float">',
    ghost(84, 24, 0.56, { hand: true }),
    '<path class="ac" d="M74 68h58l-10 14H84z"/>',
    btcCoin(124, 52, 11, false),
    '</g>',
    sparkle(194, 30, 4.5),
    sparkle(48, 36, 4, true),
  ].join(''),

  // 13. reward
  'reward-intro': () => [
    shadow(50, 101, 20),
    shadow(132, 101, 24),
    shadow(200, 101, 18),
    ghost(18, 42, 0.6, { look: true }),
    btcCoin(118, 52, 20),
    '<path class="al" d="M142 52h14m-4-4 4 4-4 4"/>',
    btcCoin(172, 52, 12, false),
    '<path class="nl" d="M192 30h24M192 80h24M196 30l8 25-8 25M212 30l-8 25 8 25"/>',
    '<text class="qm tw" x="82" y="34">?</text>',
  ].join(''),

  'reward-fees': () => [
    shadow(62, 101, 24),
    shadow(168, 101, 30),
    ghost(28, 42, 0.62, { mouth: 'smile', hand: true }),
    '<path class="ac" d="M98 62h40l-6 22h-28z"/>',
    '<path class="al" d="M104 62c6-12 22-12 28 0"/>',
    block(152, 22, 34, 24, true),
    '<g class="float d2">',
    btcCoin(169, 62, 9, false),
    '</g>',
    btcCoin(118, 50, 9, false),
    sparkle(204, 30, 4.5),
  ].join(''),

  // 14. limit
  'limit-intro': () => [
    shadow(54, 101, 22),
    shadow(166, 101, 32),
    ghost(22, 42, 0.62, { hand: true }),
    '<path class="al" d="M94 60l14-14M104 42l7 7-5 5-7-7z"/>',
    '<rect class="ac" x="132" y="26" width="68" height="66" rx="8"/>',
    '<text class="tx" x="166" y="54">21M</text>',
    btcCoin(166, 74, 10, false),
    '<path class="al" d="M114 54h12m-4-4 4 4-4 4"/>',
    '<text class="qm tw" x="210" y="38">!</text>',
  ].join(''),

  'limit-fork': () => [
    shadow(52, 101, 20),
    shadow(164, 101, 42),
    ghost(20, 42, 0.6, { look: true }),
    block(92, 46, 22, 22, true),
    '<path class="al" d="M114 57l20-18M114 57l20 18"/>',
    block(136, 24, 22, 22, true),
    '<path class="al" d="M158 35h12"/>',
    block(170, 24, 22, 22, true),
    block(136, 66, 22, 22, false),
    '<path class="nl" d="M158 77h12"/>',
    block(170, 66, 22, 22, false),
    sparkle(208, 30, 4.5),
  ].join(''),

  // 15. infinite
  'infinite-intro': () => [
    shadow(52, 101, 22),
    shadow(162, 101, 34),
    '<circle class="ac" cx="164" cy="54" r="32"/>',
    '<path class="al" d="M164 22v64M132 54h64M141 31l46 46M187 31l-46 46"/>',
    ghost(22, 42, 0.62, { look: true, hand: true }),
    magnifier(114, 46, 12, -10, 10),
    sparkle(208, 24, 4),
  ].join(''),

  'infinite-cap': () => [
    shadow(130, 102, 54),
    '<path class="nl" d="M130 34v62M106 96h48"/>',
    '<path class="al k" d="M72 44h116"/>',
    '<circle class="ac" cx="130" cy="44" r="5"/>',
    '<path class="nl" d="M72 44l-14 26h28zM188 44l-14 26h28z"/>',
    btcCoin(72, 62, 12, false),
    '<circle class="af" cx="182" cy="64" r="2.5"/><circle class="af" cx="188" cy="64" r="2.5"/><circle class="af" cx="194" cy="64" r="2.5"/><circle class="af" cx="185" cy="58" r="2.5"/><circle class="af" cx="191" cy="58" r="2.5"/>',
    ghost(18, 44, 0.56, { mouth: 'smile' }),
    sparkle(212, 26, 4.5),
  ].join(''),

  // 16. 51
  '51-intro': () => [
    shadow(126, 102, 54),
    '<path class="nl" d="M126 68l-14 26h28z"/>',
    '<path class="al k" d="M58 68l136-20"/>',
    '<rect class="ac" x="62" y="34" width="38" height="30" rx="5"/><text class="tx" x="81" y="54">51%</text>',
    '<rect class="nf" x="158" y="24" width="32" height="22" rx="4"/><text class="tx" x="174" y="39">49%</text>',
    ghost(18, 46, 0.56, { look: true }),
    '<text class="qm tw" x="122" y="32">!</text>',
  ].join(''),

  '51-shield': () => [
    shadow(52, 101, 22),
    shadow(164, 101, 36),
    '<path class="ac" d="M148 24l28 8v24c0 16-12 28-28 36-16-8-28-20-28-36V32z"/>',
    lock(148, 52, 22, 16, false, false),
    '<path class="al" d="M196 36l-16 14M200 62l-18-4"/>',
    '<path class="af" d="M206 32l-8 10h6l-3 9 9-11h-6z"/>',
    ghost(22, 42, 0.62, { mouth: 'smile', hand: true }),
    sparkle(114, 24, 4.5),
  ].join(''),

  // 17. quantum
  'quantum-intro': () => [
    shadow(50, 101, 20),
    shadow(156, 101, 36),
    '<ellipse class="al" cx="148" cy="48" rx="28" ry="11" transform="rotate(-30 148 48)"/>',
    '<ellipse class="al" cx="148" cy="48" rx="28" ry="11" transform="rotate(30 148 48)"/>',
    '<circle class="af" cx="148" cy="48" r="5"/>',
    lock(202, 56, 22, 18, false, true),
    ghost(18, 42, 0.62, { look: true }),
    '<text class="qm tw" x="92" y="34">?</text>',
  ].join(''),

  'quantum-vault': () => [
    shadow(50, 101, 20),
    shadow(162, 101, 42),
    '<rect class="nf" x="108" y="30" width="38" height="58" rx="5"/>',
    lock(127, 56, 18, 14, true, false),
    '<rect class="ac" x="166" y="30" width="44" height="58" rx="5"/>',
    '<path class="hl" d="M188 40l14 5v12c0 9-6 15-14 19-8-4-14-10-14-19V45z"/>',
    '<path class="al" d="M183 56l4 4 7-8"/>',
    ghost(20, 42, 0.6, { look: true, hand: true }),
    sparkle(216, 24, 4.5),
  ].join(''),

  // 18. money
  'money-intro': () => [
    shadow(52, 101, 22),
    shadow(164, 101, 34),
    '<rect class="nf" x="116" y="28" width="46" height="28" rx="4" transform="rotate(-8 139 42)"/>',
    '<circle class="ac" cx="139" cy="42" r="7" transform="rotate(-8 139 42)"/>',
    '<path class="ac" d="M158 84c0-18 12-26 28-26s28 8 28 26z"/>',
    '<path class="al" d="M174 64l4 8M188 62l2 10M200 66l-2 6"/>',
    ghost(22, 42, 0.62, { look: true }),
    '<text class="qm tw" x="92" y="32">?</text>',
  ].join(''),

  'money-roles': () => [
    shadow(50, 101, 20),
    shadow(166, 101, 42),
    btcCoin(120, 38, 13, false),
    '<path class="al" d="M110 58h20m-5-4 5 4-5 4"/>',
    '<path class="ac" d="M150 28h28l8 10-8 10h-28z"/><text class="tx" x="164" y="42">=</text>',
    '<rect class="nf" x="194" y="32" width="24" height="30" rx="5"/>',
    '<path class="al" d="M200 32v-6h12v6"/>',
    btcCoin(206, 48, 7, false),
    ghost(20, 42, 0.6, { mouth: 'smile', hand: true }),
    sparkle(146, 74, 4),
  ].join(''),

  // 19. nation
  'nation-intro': () => [
    shadow(48, 101, 22),
    shadow(120, 101, 20),
    shadow(192, 101, 22),
    '<path class="ac" d="M22 48l26-14 26 14z"/>',
    '<rect class="ac" x="26" y="48" width="44" height="40" rx="2"/>',
    '<path class="nl" d="M36 56v24M48 56v24M60 56v24"/>',
    ghost(90, 44, 0.58, { look: true }),
    '<path class="nf" d="M164 44h56l-6-12h-44z"/>',
    '<rect class="nf" x="168" y="44" width="48" height="44" rx="3"/>',
    btcCoin(192, 66, 11, false),
    '<text class="qm tw" x="150" y="32">?</text>',
  ].join(''),

  'nation-laws': () => [
    shadow(52, 101, 22),
    shadow(168, 101, 36),
    '<rect class="nf" x="122" y="24" width="44" height="62" rx="5"/>',
    '<path class="nl" d="M132 38h24M132 48h24M132 58h16"/>',
    '<circle class="ac" cx="152" cy="72" r="7"/>',
    '<rect class="ac" x="178" y="48" width="38" height="38" rx="5"/>',
    '<path class="al" d="M188 56h18"/>',
    '<circle class="hl" cx="197" cy="40" r="9"/>',
    ghost(22, 42, 0.62, { look: true, hand: true }),
    sparkle(212, 24, 4),
  ].join(''),

  // 20. freedom
  'freedom-intro': () => [
    shadow(120, 101, 26),
    cloud(48, 28, 0.9),
    cloud(192, 32, 0.8),
    ghost(86, 38, 0.64, { mouth: 'smile' }),
    paw(98, 66, -30, 0.68),
    paw(146, 66, 30, 0.68),
    '<g class="float d2">',
    keyIcon(184, 48, 25, 22),
    '</g>',
    '<text class="qm tw" x="64" y="42">!</text>',
    sparkle(162, 22, 4.5),
  ].join(''),

  'freedom-tips': () => [
    shadow(54, 101, 22),
    shadow(166, 101, 38),
    '<rect class="nf" x="114" y="28" width="44" height="58" rx="5"/>',
    '<path class="nl" d="M124 42h24M124 52h24M124 62h18"/>',
    '<path class="al" d="M134 72l5 5 10-10"/>',
    cloud(194, 46, 0.85),
    '<path class="al k" d="M180 34l28 24M208 34l-28 24"/>',
    ghost(24, 42, 0.62, { mouth: 'smile', hand: true }),
    sparkle(104, 24, 4),
  ].join(''),

  // 21. fair
  'fair-intro': () => [
    shadow(48, 101, 20),
    shadow(166, 101, 42),
    '<path class="nl" d="M110 88l26-44 22 24 26-42 30 62z"/>',
    '<path class="al" d="M110 88l26-44 22 24 26-42"/>',
    '<path class="nl" d="M88 32v60"/>',
    '<path class="ac" d="M88 32h22l-5 7 5 7H88z"/>',
    ghost(22, 42, 0.62, { look: true }),
    '<text class="qm tw" x="150" y="34">?</text>',
  ].join(''),

  'fair-gate': () => [
    shadow(48, 101, 20),
    shadow(162, 101, 42),
    '<path class="ac" d="M112 88V44a22 22 0 0 1 44 0v44"/>',
    btcCoin(134, 48, 11, false),
    '<path class="nl" d="M174 52v36M214 52v36"/>',
    '<path class="al" d="M174 62q20 12 40 0"/>',
    '<circle class="af" cx="174" cy="48" r="4"/><circle class="af" cx="214" cy="48" r="4"/>',
    ghost(20, 42, 0.6, { mouth: 'smile', hand: true }),
    sparkle(134, 18, 4.5),
  ].join(''),

  // 22. death
  'death-intro': () => [
    shadow(54, 101, 22),
    shadow(164, 101, 34),
    '<rect class="nf" x="128" y="48" width="68" height="44" rx="7"/>',
    '<path class="nl" d="M128 64h68"/>',
    lock(162, 62, 18, 14, false, true),
    '<g class="float d2">',
    keyIcon(204, 24, 30, 18),
    '</g>',
    ghost(24, 40, 0.62, { look: true }),
    '<text class="qm tw" x="98" y="34">?</text>',
  ].join(''),

  'death-memo': () => [
    shadow(54, 101, 22),
    shadow(186, 101, 26),
    '<rect class="nf" x="96" y="42" width="38" height="46" rx="4"/>',
    '<path class="nl" d="M104 54h22M104 64h16M104 74h20"/>',
    '<path class="al dash" d="M138 66h24"/>',
    '<path class="al" d="M156 61l6 5-6 5"/>',
    '<rect class="ac" x="168" y="46" width="44" height="40" rx="6"/>',
    '<circle class="hl" cx="190" cy="66" r="8"/>',
    '<path class="al" d="M190 66v-4"/>',
    ghost(22, 42, 0.6, { mouth: 'smile', hand: true }),
    sparkle(214, 28, 4.5),
  ].join(''),

  // 23. future
  'future-intro': () => [
    shadow(52, 101, 22),
    shadow(168, 101, 40),
    '<rect class="nf" x="108" y="64" width="68" height="8" rx="3"/>',
    '<path class="nl" d="M142 72v24M126 96h32"/>',
    '<rect class="ac" x="126" y="42" width="24" height="22" rx="4"/>',
    '<path class="al" d="M150 48c7 0 7 10 0 10"/>',
    '<path class="al steam" d="M134 36q-3-5 0-10"/><path class="al steam d2" d="M142 36q-3-5 0-10"/>',
    '<path class="nl" d="M186 92V40h18v52M204 92V56h16v36"/>',
    ghost(22, 42, 0.6, { look: true }),
    sparkle(164, 24, 4.5),
  ].join(''),

  'future-country': () => [
    shadow(52, 101, 22),
    shadow(166, 101, 36),
    '<path class="ac" d="M122 44h84l-6-14h-72z"/>',
    '<rect class="nf" x="128" y="44" width="72" height="48" rx="3"/>',
    '<rect class="ac" x="138" y="54" width="24" height="38" rx="2"/>',
    '<rect class="hl" x="170" y="54" width="22" height="18" rx="2"/>',
    btcCoin(181, 63, 7, false),
    ghost(24, 42, 0.62, { mouth: 'smile', hand: true }),
    sparkle(212, 24, 4.5),
  ].join(''),
};

export const SCENE_IDS = Object.keys(SCENES);

export function renderScene(id) {
  const build = SCENES[id];
  if (!build) {
    throw new Error(`未知の挿絵IDです: ${id}`);
  }
  currentWear = ARTICLE_WEAR[id.split('-')[0]] ?? null;
  try {
    return `<svg class="scene" viewBox="0 0 240 110" aria-hidden="true">${build()}</svg>`;
  } finally {
    currentWear = null;
  }
}
