// SEO 静的検証（ビルド成果物の解析）:
// - sitemap.xml / robots.txt / llms.txt の網羅性と書式
// - robots meta（index/noindex）
// - meta description の固有性・長さ・日英整合
// - JSON-LD 構造化データ（WebSite / CollectionPage / Article / BreadcrumbList / FAQPage）
// - 関連する疑問（.related-stories）の内部リンク整合
// - ceo のファーストビュー画像の LCP 最適化（fetchpriority="high", loading="lazy" なし）

import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { BUILD_DIR } from './helpers.mjs';
import { BASE_PATH, UNITS } from './site-data.mjs';
import { ARTICLES, SITE_URL } from '../src/lib/site.js';

const read = (rel) => readFile(path.join(BUILD_DIR, rel), 'utf8');
const ROUTES = ['', ...UNITS.map(({ slug }) => `${slug}/`)];
const JA_KANJI_KANA = /[\u3040-\u30ff\u4e00-\u9fff]/;

function decodeEntities(text) {
  return text
    .replaceAll('&quot;', '"')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&#39;', "'");
}

function getTagContent(html, pattern) {
  const m = html.match(pattern);
  return m ? decodeEntities(m[1]) : null;
}

test('sitemap.xml が全48ページと hreflang を網羅し、404 を含まない', async () => {
  const xml = await read('sitemap.xml');
  assert.ok(xml.startsWith('<?xml '), 'XML 宣言から始まること');
  assert.ok(xml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), 'Sitemap 名前空間があること');
  assert.ok(xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'), 'xhtml 名前空間があること');
  assert.ok(!xml.includes('404.html'), '404.html を含まないこと');

  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  assert.equal(urlBlocks.length, 48, '48件の URL があること（日24＋英24）');

  const locs = new Set();
  for (const block of urlBlocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.ok(loc, '<loc> があること');
    locs.add(loc);
    assert.match(block, /<xhtml:link rel="alternate" hreflang="ja" href="[^"]+"/, 'hreflang="ja" があること');
    assert.match(block, /<xhtml:link rel="alternate" hreflang="en" href="[^"]+"/, 'hreflang="en" があること');
    assert.match(block, /<xhtml:link rel="alternate" hreflang="x-default" href="[^"]+"/, 'hreflang="x-default" があること');
  }

  for (const route of ROUTES) {
    assert.ok(locs.has(SITE_URL + route), `JA URL があること: ${route}`);
    assert.ok(locs.has(SITE_URL + 'en/' + route), `EN URL があること: en/${route}`);
  }
});

test('robots.txt と llms.txt が生成され、必要項目を含む', async () => {
  const robots = await read('robots.txt');
  assert.ok(robots.includes('User-agent: *'), 'User-agent があること');
  assert.ok(robots.includes('Allow: /'), 'Allow があること');
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}sitemap.xml`), 'Sitemap の URL があること');

  const llms = await read('llms.txt');
  for (const { slug } of UNITS) {
    assert.ok(llms.includes(SITE_URL + slug + '/'), `llms.txt に JA URL があること: ${slug}`);
    assert.ok(llms.includes(SITE_URL + 'en/' + slug + '/'), `llms.txt に EN URL があること: en/${slug}`);
  }
});

test('robots meta が 404 で noindex、公開48ページで index になっている', async () => {
  const notFound = await read('404.html');
  assert.ok(notFound.includes('<meta name="robots" content="noindex"'), '404 は noindex');

  for (const langPrefix of ['', 'en/']) {
    for (const route of ROUTES) {
      const html = await read(`${langPrefix}${route}index.html`);
      assert.ok(
        html.includes('<meta name="robots" content="index, follow, max-image-preview:large"'),
        `${langPrefix}${route}: robots meta`,
      );
    }
  }
});

test('全48ページの meta description が固有で適切な長さ・言語になっている', async () => {
  const seen = new Set();
  for (const langPrefix of ['', 'en/']) {
    for (const route of ROUTES) {
      const html = await read(`${langPrefix}${route}index.html`);
      const desc = getTagContent(html, /<meta name="description" content="([^"]*)"/);
      const title = getTagContent(html, /<title>([^<]*)<\/title>/);
      const h1 = getTagContent(html, /<h1[^>]*>([\s\S]*?)<\/h1>/)?.replace(/<[^>]*>/g, '');

      assert.ok(desc, `${langPrefix}${route}: description があること`);
      assert.ok(!seen.has(desc), `${langPrefix}${route}: description が重複しないこと`);
      seen.add(desc);
      assert.notEqual(desc, title, `${langPrefix}${route}: title と同一でないこと`);
      assert.notEqual(desc, h1, `${langPrefix}${route}: h1 と同一でないこと`);

      if (langPrefix === 'en/') {
        assert.ok(!JA_KANJI_KANA.test(desc), `en/${route}: 英語 description に日本語が残らないこと`);
        assert.ok(desc.length >= 85 && desc.length <= 180, `en/${route}: 長さ ${desc.length} 文字が 85〜180 の範囲内`);
      } else {
        assert.ok(desc.length >= 45 && desc.length <= 130, `${route}: 長さ ${desc.length} 文字が 45〜130 の範囲内`);
      }
    }
  }
});

test('JSON-LD 構造化データが全48ページに正しく埋め込まれている', async () => {
  for (const langPrefix of ['', 'en/']) {
    const isEn = langPrefix === 'en/';
    for (const route of ROUTES) {
      const html = await read(`${langPrefix}${route}index.html`);
      const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(match, `${langPrefix}${route}: JSON-LD スクリプトがあること`);
      const data = JSON.parse(match[1]);
      assert.equal(data['@context'], 'https://schema.org');
      assert.ok(Array.isArray(data['@graph']), `${langPrefix}${route}: @graph 配列があること`);

      if (isEn) {
        assert.ok(!JA_KANJI_KANA.test(match[1]), `en/${route}: JSON-LD に日本語が残らないこと`);
      }

      if (route === '') {
        const website = data['@graph'].find((item) => item['@type'] === 'WebSite');
        const collection = data['@graph'].find((item) => item['@type'] === 'CollectionPage');
        assert.ok(website, `${langPrefix}: WebSite があること`);
        assert.ok(collection, `${langPrefix}: CollectionPage があること`);
        assert.equal(collection.mainEntity?.numberOfItems, ARTICLES.length);
        assert.equal(collection.mainEntity?.itemListElement?.length, ARTICLES.length);
        for (const [i, article] of ARTICLES.entries()) {
          assert.equal(
            collection.mainEntity.itemListElement[i].url,
            SITE_URL + langPrefix + article.slug + '/',
          );
        }
      } else {
        const slug = route.slice(0, -1);
        const articleMeta = ARTICLES.find((a) => a.slug === slug);
        const articleLd = data['@graph'].find(
          (item) => Array.isArray(item['@type']) && item['@type'].includes('Article') && item['@type'].includes('LearningResource'),
        );
        const breadcrumb = data['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
        const faq = data['@graph'].find((item) => item['@type'] === 'FAQPage');

        assert.ok(articleLd, `${langPrefix}${route}: Article/LearningResource があること`);
        assert.ok(breadcrumb, `${langPrefix}${route}: BreadcrumbList があること`);
        assert.equal(breadcrumb.itemListElement?.length, 2);

        if (articleMeta.openQuestion) {
          assert.equal(faq, undefined, `${langPrefix}${route}: openQuestion は FAQPage を出さない`);
        } else {
          assert.ok(faq, `${langPrefix}${route}: FAQPage があること`);
          const qa = faq.mainEntity?.[0];
          assert.ok(qa?.name && qa?.acceptedAnswer?.text, `${langPrefix}${route}: FAQ の質問と回答が空でないこと`);
          assert.ok(!/<[^>]*>/.test(qa.acceptedAnswer.text), `${langPrefix}${route}: FAQ 回答に HTML タグがないこと`);
          assert.ok(!qa.acceptedAnswer.text.includes('undefined'), `${langPrefix}${route}: undefined を含まないこと`);
        }
      }
    }
  }
});

test('各話の関連リンク（.related-stories）が3件あり、自己・次話と重複しない', async () => {
  for (const [i, article] of ARTICLES.entries()) {
    const nextSlug = ARTICLES[i + 1]?.slug;
    for (const langPrefix of ['', 'en/']) {
      const html = await read(`${langPrefix}${article.slug}/index.html`);
      const nav = html.match(/<nav class="related-stories"[^>]*>([\s\S]*?)<\/nav>/);
      assert.ok(nav, `${langPrefix}${article.slug}: .related-stories があること`);
      const hrefs = [...nav[1].matchAll(/<a[^>]* href="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(hrefs.length, 3, `${langPrefix}${article.slug}: 関連リンクが3件あること`);

      const expectedPrefix = BASE_PATH + langPrefix;
      const slugs = hrefs.map((href) => {
        assert.ok(href.startsWith(expectedPrefix), `${langPrefix}${article.slug}: 言語プレフィックス一致 (${href})`);
        return href.slice(expectedPrefix.length).replace(/\/$/, '');
      });
      assert.equal(new Set(slugs).size, 3, `${langPrefix}${article.slug}: 関連リンクに重複がないこと`);
      assert.ok(!slugs.includes(article.slug), `${langPrefix}${article.slug}: 自分自身を指さないこと`);
      if (nextSlug) {
        assert.ok(!slugs.includes(nextSlug), `${langPrefix}${article.slug}: 次の話と重複しないこと`);
      }
    }
  }
});

test('ceo のニュース画像が fetchpriority="high" かつ loading="lazy" なしになっている', async () => {
  for (const rel of ['ceo/index.html', 'en/ceo/index.html']) {
    const html = await read(rel);
    const imgTag = html.match(/<img[^>]*news-telop[^>]*>/)?.[0];
    assert.ok(imgTag, `${rel}: news-telop img タグがあること`);
    assert.ok(imgTag.includes('fetchpriority="high"'), `${rel}: fetchpriority="high" があること`);
    assert.ok(!imgTag.includes('loading="lazy"'), `${rel}: loading="lazy" がないこと`);
  }
});
