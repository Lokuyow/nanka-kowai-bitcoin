<script>
  import { BASE_PATH, SITE_ABBR, SITE_TITLE, siteUrl } from './site.js';
  import { serializeJsonLd } from './structured-data.js';
  import dictionary from '../../static/i18n-en.js';

  // path を渡したページだけ共有用のメタデータを出す。英語版（/en/）は OGP も英語にする。
  let { title, description, path, shareEn, lang = 'ja', shareType, section, jsonLd } = $props();
  // 日本語の <title> は末尾に略称を添える（英語版は辞書の訳で、略称を付けない）。
  let jaSiteName = SITE_TITLE + '（' + SITE_ABBR + '）';
  let jaTitle = $derived(title === SITE_TITLE ? jaSiteName : title + '：' + jaSiteName);
  let en = $derived(lang === 'en');
  // <title> と description は、言語切り替えで辞書と突き合わせるので辞書の訳を使う。
  let documentTitle = $derived(en ? dictionary[jaTitle] : jaTitle);
  let isArticle = $derived(shareType === 'article');
  let metaDescription = $derived(en ? dictionary[description] : description);
  let url = $derived(path === undefined ? undefined : siteUrl(path, lang));
  let ogTitle = $derived(en ? shareEn.title : title);
  let ogDescription = $derived(en ? shareEn.text : description);
  let sectionName = $derived(section ? (en ? dictionary[section] : section) : undefined);
  let jsonLdScript = $derived(
    jsonLd ? '<script type="application/ld+json">' + serializeJsonLd(jsonLd) + '</scr' + 'ipt>' : ''
  );
</script>

<svelte:head>
  <title>{documentTitle}</title>
  <meta name="description" content={metaDescription} />
  {#if !en}
    <link rel="preload" href={BASE_PATH + 'fonts/m-plus-1-code-title.woff2'} as="font" type="font/woff2" crossorigin="anonymous" />
  {/if}
  {#if url}
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href={url} />
    <link rel="alternate" hreflang="ja" href={siteUrl(path)} />
    <link rel="alternate" hreflang="en" href={siteUrl(path, 'en')} />
    <link rel="alternate" hreflang="x-default" href={siteUrl(path)} />
    <meta property="og:type" content={shareType} />
    <meta property="og:site_name" content={en ? dictionary[SITE_TITLE] : jaSiteName} />
    <meta property="og:title" content={ogTitle} />
    {#if !isArticle}
      <meta property="og:description" content={ogDescription} />
    {/if}
    {#if isArticle && sectionName}
      <meta property="article:section" content={sectionName} />
    {/if}
    <meta property="og:url" content={url} />
    <meta property="og:locale" content={en ? 'en_US' : 'ja_JP'} />
    <meta property="og:locale:alternate" content={en ? 'ja_JP' : 'en_US'} />
    <meta property="og:image" content={url + 'ogp.png'} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={ogTitle} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={ogTitle} />
    {#if !isArticle}
      <meta name="twitter:description" content={ogDescription} />
    {/if}
    <meta name="twitter:image" content={url + 'ogp.png'} />
    <meta name="twitter:image:alt" content={ogTitle} />
  {:else}
    <meta name="robots" content="noindex" />
  {/if}
  {#if jsonLdScript}
    {@html jsonLdScript}
  {/if}
</svelte:head>
