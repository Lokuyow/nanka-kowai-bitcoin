// 英語版（/en/）のページを、ビルド時に英語の HTML にする。
// ブラウザの i18n.js と同じ規則（data-i18n / data-i18n-html / data-i18n-label と、原文をキーにした辞書）で訳し、
// 日本語に戻せるよう原文を data-i18n-orig / data-i18n-orig-label に残す。
// 辞書で引けなかった要素はそのまま残し、これまでどおりブラウザ側で訳す。
// あわせて、サイト内のページへのリンクを英語版の URL にする。
import dictionary from '../../static/i18n-en.js';

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const stripComments = (s) => s.replace(/<!--[\s\S]*?-->/g, '');

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    return NAMED[e.toLowerCase()] ?? m;
  });
}
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 開始タグ（属性値の中の > にも対応する）
const START_TAG = /<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/g;

function attrValue(attrs, name) {
  const m = attrs.match(new RegExp('\\s' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'>]+))'));
  return m ? decode(m[1] ?? m[2] ?? m[3]) : null;
}
const hasAttr = (attrs, name) => new RegExp('\\s' + name + '(?=[\\s=]|$)').test(attrs);
function setAttr(attrs, name, value) {
  const re = new RegExp('(\\s' + name + '\\s*=\\s*)(?:"[^"]*"|\'[^\']*\'|[^\\s"\'>]+)');
  return re.test(attrs) ? attrs.replace(re, (_, p) => p + '"' + escapeAttr(value) + '"') : attrs + ' ' + name + '="' + escapeAttr(value) + '"';
}

// from（開始タグの直後）から、対応する閉じタグの位置を探す。
function findClose(html, name, from) {
  const re = new RegExp('<(/?)' + name + '(?=[\\s>/])[^>]*?(/?)>', 'gi');
  re.lastIndex = from;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    if (m[1]) depth--;
    else if (!m[2]) depth++;
    if (depth === 0) return m.index;
  }
  return -1;
}

// ブラウザの innerHTML に近い形にそろえて辞書を引く（原稿の書き方の差を吸収する）。
function lookupHtml(inner) {
  const key = norm(stripComments(inner));
  return dictionary[key] ?? dictionary[key.replace(/<br\s*\/>/g, '<br>')];
}

export function translateHtml(html, base) {
  const missing = [];
  let out = '';
  let pos = 0;
  let m;
  START_TAG.lastIndex = 0;
  while ((m = START_TAG.exec(html))) {
    const [, name, attrs, selfClose] = m;
    const start = m.index;
    const end = START_TAG.lastIndex;
    let next = attrs;

    if (hasAttr(attrs, 'data-i18n-label')) {
      const attr = hasAttr(attrs, 'aria-label') ? 'aria-label' : hasAttr(attrs, 'alt') ? 'alt' : null;
      const ja = attr && attrValue(attrs, attr);
      const en = ja && dictionary[norm(ja)];
      if (en !== undefined && en !== null && ja) {
        next = setAttr(setAttr(next, attr, en), 'data-i18n-orig-label', ja);
      } else if (ja) missing.push(norm(ja));
    }

    // サイト内のページへのリンクは英語版の URL にする（静的ファイルは対象外）。
    if (name.toLowerCase() === 'a') {
      const href = attrValue(attrs, 'href');
      const page = href?.startsWith(base) && href.slice(base.length).match(/^((?:[\w-]+\/)?)([#?].*)?$/);
      if (page && !href.slice(base.length).startsWith('en/')) {
        next = setAttr(next, 'href', base + 'en/' + page[1] + (page[2] ?? ''));
      }
    }

    const kind = hasAttr(attrs, 'data-i18n-html') ? 'html' : hasAttr(attrs, 'data-i18n') ? 'text' : null;
    if (kind && !selfClose) {
      const close = findClose(html, name, end);
      const inner = close === -1 ? null : html.slice(end, close);
      let translated = null;
      if (inner !== null && kind === 'text' && !/<(?!!--)/.test(inner)) {
        const ja = decode(stripComments(inner));
        const en = attrValue(attrs, 'data-i18n-en') ?? dictionary[norm(ja)];
        if (en !== undefined && en !== null) {
          translated = escapeText(en);
          next = setAttr(next, 'data-i18n-orig', ja);
        } else missing.push(norm(ja));
      } else if (inner !== null && kind === 'html') {
        const en = lookupHtml(inner);
        if (en !== undefined && en !== null) {
          translated = en;
          // ブラウザの innerHTML と同じ <br> にそろえて残す（i18n.js はこれを辞書のキーにする）。
          next = setAttr(next, 'data-i18n-orig', inner.replace(/<br\s*\/>/g, '<br>'));
        } else missing.push(norm(stripComments(inner)));
      }
      if (translated !== null) {
        out += html.slice(pos, start) + '<' + name + next + '>' + translated;
        pos = close;
        START_TAG.lastIndex = close;
        continue;
      }
    }

    if (next !== attrs) {
      out += html.slice(pos, start) + '<' + name + next + (selfClose ? '/' : '') + '>';
      pos = end;
    }
  }
  return { html: out + html.slice(pos), missing };
}
