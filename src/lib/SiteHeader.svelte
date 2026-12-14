<script>
  import { BASE_PATH, SITE_ABBR } from './site.js';
</script>

<header class="site-header">
  <a class="skip-link" href="#main-content" data-i18n>本文へ移動</a>
  <a class="brand" href={BASE_PATH}><span class="brand-mark"><img class="brand-icon" src={BASE_PATH + 'brand-mark.svg'} alt="" width="46" height="46" /><span class="brand-abbr" lang="ja">{SITE_ABBR}</span></span><b data-i18n-html>なんか よくわからんけど<br>こわい ビットコイン</b></a>
  <span class="head-right">
    <button class="theme-toggle" type="button" aria-label="テーマ：端末に合わせる（次はライト）" aria-pressed="false"><svg class="ic-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><svg class="ic-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M19.8 4.2l-1.6 1.6M5.8 18.2l-1.6 1.6"/></svg><svg class="ic-sys" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/></svg></button>
    <!-- 読み上げ名は見えている「日本語 EN」のまま。いま表示中の言語だけ補足を読む（CSS で片方を display:none にする）。 -->
    <button class="lang-toggle" type="button"><span class="lg-ja" lang="ja">日本語</span><span class="sr-only lg-now-ja" lang="ja">（表示中）</span><span class="lg-en" lang="en">EN</span><span class="sr-only lg-now-en" lang="en"> (current)</span></button>
  </span>
</header>
