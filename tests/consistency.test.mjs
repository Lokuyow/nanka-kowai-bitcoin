// 整合性チェック（ブラウザ不要・ファイルの静的解析）:
// - 各話の <title> と h1 の一致
// - ヘッダーの話数（n / 23）
// - 前後ナビの鎖（1→23）と一覧リンク
// - トップのカード23件と各話 h1 の一致
// - 内部リンク切れなし
// - ogp.png が 1200×630

import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { BUILD_DIR } from './helpers.mjs';
import { SITE_TITLE, UNITS, BASE_PATH } from './site-data.mjs';
import { ARTICLES, HOME, SITE_URL } from '../src/lib/site.js';

const read = (rel) => readFile(path.join(BUILD_DIR, rel), 'utf8');

function stripTags(html) {
  return html.replace(/<br\s*\/?>/g, '').replace(/<[^>]*>/g, '');
}

function getTitle(html) {
  const m = html.match(/<title>([^<]*)<\/title>/);
  assert.ok(m, '<title> があること');
  return m[1];
}

function getH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  assert.ok(m, '<h1> があること');
  return stripTags(m[1]);
}

test('各話の title と h1 が一致する', async () => {
  for (const { slug } of UNITS) {
    const html = await read(`${slug}/index.html`);
    assert.equal(getTitle(html), `${getH1(html)}：${SITE_TITLE}（こわビ）`, slug);
  }
});

test('ヘッダーの話数が n / 23 で正しい', async () => {
  for (const [i, { slug }] of UNITS.entries()) {
    const html = await read(`${slug}/index.html`);
    assert.ok(html.includes(`${i + 1} / 23`), `${slug}: ヘッダーに ${i + 1} / 23 があること`);
  }
});

test('前後ナビの鎖が 1→23 でつながっている', async () => {
  for (const [i, { slug }] of UNITS.entries()) {
    const html = await read(`${slug}/index.html`);
    const nav = html.match(/<nav class="tabbar"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav, `${slug}: 固定ナビ（.tabbar）があること`);
    const hrefs = [...nav[1].matchAll(/<a[^>]* href="([^"]+)"/g)].map((m) => m[1]);
    const expected = [];
    if (i > 0) expected.push(`${BASE_PATH}${UNITS[i - 1].slug}/`);
    expected.push(`${BASE_PATH}#story-${slug}`);
    if (i < UNITS.length - 1) expected.push(`${BASE_PATH}${UNITS[i + 1].slug}/`);
    assert.deepEqual(hrefs, expected, `${slug}: 前・一覧・次の順で正しいこと`);
  }
});

test('トップのカード23件が各話の h1 と一致する', async () => {
  const top = await read('index.html');
  const cards = [...top.matchAll(/<li id="story-([^"]+)">\s*<a class="unit" href="([^"]+)\/">([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length, UNITS.length, 'カードが23件あること');
  for (const [i, { slug }] of UNITS.entries()) {
    assert.equal(cards[i][1], slug, `一覧に戻るリンクの位置: ${slug}`);
    assert.equal(cards[i][2], BASE_PATH + slug, `カード${i + 1}件目のリンク先`);
    const q = cards[i][3].match(/<span class="q"[^>]*>([\s\S]*?)<\/span>/);
    assert.ok(q, `${slug}: カードの見出しがあること`);
    const unitHtml = await read(`${slug}/index.html`);
    assert.equal(stripTags(q[1]), getH1(unitHtml), `${slug}: カード見出しと h1 の一致`);
  }
});

test('内部リンク切れがない', async () => {
  const pages = ['', ...UNITS.map((u) => `${u.slug}/`)];
  const files = ['404.html', ...[...pages, ...pages.map((page) => 'en/' + page)].map((page) => page + 'index.html')];
  const missing = [];
  for (const rel of files) {
    const html = await read(rel);
    const pageUrl = new URL(rel, SITE_URL);
    const attrs = [
      ...html.matchAll(/<(?:a|link|script|img)[^>]* (?:href|src)="([^"]+)"/g),
      ...html.matchAll(/<meta property="og:image" content="([^"]+)"/g),
    ].map((m) => m[1]);
    for (const raw of attrs) {
      if (raw.startsWith('#')) continue;
      const url = new URL(raw, pageUrl);
      if (url.origin !== pageUrl.origin || !url.pathname.startsWith(BASE_PATH)) continue;
      const pathname = decodeURIComponent(url.pathname.slice(BASE_PATH.length));
      const target =
        pathname === '' || pathname.endsWith('/')
          ? path.join(BUILD_DIR, pathname, 'index.html')
          : path.join(BUILD_DIR, pathname);
      try {
        await access(target);
      } catch {
        missing.push(`${rel} -> ${raw}`);
      }
    }
  }
  assert.deepEqual(missing, [], `リンク切れ: ${missing.join(' / ')}`);
});

test('ogp.png が 1200×630', async () => {
  const pages = ['', ...UNITS.map((u) => `${u.slug}/`)];
  const targets = [...pages, ...pages.map((page) => 'en/' + page)].map((page) => page + 'ogp.png');
  for (const rel of targets) {
    const buf = await readFile(path.join(BUILD_DIR, rel));
    assert.equal(buf.toString('ascii', 1, 4), 'PNG', `${rel}: PNG であること`);
    assert.equal(buf.readUInt32BE(16), 1200, `${rel}: 幅1200`);
    assert.equal(buf.readUInt32BE(20), 630, `${rel}: 高さ630`);
  }
});

test('トップと各話の canonical・OGP は公開 URL を指す', async () => {
  for (const route of ['', ...UNITS.map(({ slug }) => `${slug}/`)]) {
    const html = await read(route + 'index.html');
    const url = SITE_URL + route;
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `${route}: canonical`);
    assert.ok(html.includes(`<meta property="og:url" content="${url}"`), `${route}: og:url`);
    assert.ok(html.includes(`<meta property="og:image" content="${url}ogp.png"`), `${route}: og:image`);
  }
});

test('英語版（/en/）は英語の OGP と、日本語版への相互リンクを持つ', async () => {
  const shares = [{ route: '', ...HOME }, ...ARTICLES.map((article) => ({ route: article.slug + '/', ...article }))];
  for (const { route, shareEn } of shares) {
    const html = await read('en/' + route + 'index.html');
    const url = SITE_URL + 'en/' + route;
    const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
    assert.match(html, /<html lang="en" data-page-lang="en">/, `en/${route}: lang`);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `en/${route}: canonical`);
    assert.ok(html.includes(`<meta property="og:url" content="${url}"`), `en/${route}: og:url`);
    assert.ok(html.includes(`<meta property="og:image" content="${url}ogp.png"`), `en/${route}: og:image`);
    assert.ok(html.includes(`<meta property="og:locale" content="en_US"`), `en/${route}: og:locale`);
    assert.ok(html.includes(`<meta property="og:title" content="${escape(shareEn.title)}"`), `en/${route}: og:title`);
    if (route === '') {
      assert.ok(html.includes(`<meta property="og:description" content="${escape(shareEn.text)}"`), `en/${route}: og:description`);
    } else {
      assert.ok(!html.includes('og:description'), `en/${route}: 記事の og:description は出さない（疑問文だけ）`);
    }
    assert.ok(html.includes(`<link rel="alternate" hreflang="ja" href="${SITE_URL + route}"`), `en/${route}: hreflang ja`);
    assert.ok(!/<title>[^<]*[\u3040-\u30ff]/.test(html), `en/${route}: 英語のタイトル`);

    const ja = await read(route + 'index.html');
    assert.match(ja, /<html lang="ja">/, `${route}: lang`);
    assert.ok(ja.includes(`<link rel="alternate" hreflang="en" href="${url}"`), `${route}: hreflang en`);
  }
});

test('英語版（/en/）は JS なしでも本文が英語で、サイト内リンクも英語版を指す', async () => {
  const routes = ['', ...UNITS.map(({ slug }) => slug + '/')];
  for (const route of routes) {
    const html = await read(`en/${route}index.html`);
    const body = html.slice(html.indexOf('<body'));
    // 訳す対象の要素（data-i18n / data-i18n-html）の中身と、data-i18n-label の読み上げ名に日本語が残っていないこと。
    // 原文は data-i18n-orig 属性に入るので、属性を除いた要素の中身だけを見る。
    const residue = [];
    for (const m of body.matchAll(/<([a-z][\w-]*)[^>]*\sdata-i18n(?:-html)?(?=[\s=>])[^>]*>([\s\S]*?)<\/\1>/g)) {
      const text = m[2].replace(/<[^>]*>/g, '');
      if (/[぀-ヿ]/.test(text)) residue.push(text.trim().slice(0, 40));
    }
    for (const m of body.matchAll(/<[^>]*\sdata-i18n-label[^>]*>/g)) {
      const label = m[0].match(/\s(?:aria-label|alt)="([^"]*)"/)?.[1] ?? '';
      if (/[぀-ヿ]/.test(label)) residue.push(label.slice(0, 40));
    }
    assert.deepEqual(residue, [], `en/${route}: 日本語が残っている`);

    const japaneseLinks = [...body.matchAll(/<a\s[^>]*href="([^"]*)"/g)]
      .map((m) => m[1])
      .filter((href) => href.startsWith(BASE_PATH) && !href.startsWith(BASE_PATH + 'en/') && !/\.\w+$/.test(href.split(/[?#]/)[0]));
    assert.deepEqual(japaneseLinks, [], `en/${route}: 日本語版へのリンクが残っている`);
  }
});
