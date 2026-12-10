<script>
  import { BASE_PATH, articlePath } from './site.js';
  import ArticleIcon from './ArticleIcon.svelte';

  let { article, previous, next, total } = $props();
</script>

{#snippet symbol(path)}
  <svg class="nav-symbol" viewBox="0 0 24 24" aria-hidden="true">
    <path d={path} />
  </svg>
{/snippet}

<!-- 読み上げ名には画面に見えている文字（話の名前・位置）を含める。音声操作で「価格をクリック」と言っても押せるようにする。 -->
{#snippet destination(target, label)}
  <span class="sr-only" data-i18n>{label}</span>
  <ArticleIcon slug={target.slug} />
  <span class="nav-title" data-i18n>{target.navTitle}</span>
{/snippet}

<nav class="tabbar" aria-label="記事の移動" data-i18n-label>
  {#if previous}
    <a class="tb" href={articlePath(previous.slug)}>
      {@render symbol('M15 6l-6 6 6 6')}
      {@render destination(previous, '前の話：')}
    </a>
  {:else}
    <span class="tb off" aria-hidden="true">{@render symbol('M15 6l-6 6 6 6')}</span>
  {/if}
  <a class="tb idx" href={BASE_PATH + '#story-' + article.slug}>
    {@render symbol('M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01')}
    <span class="sr-only" data-i18n>一覧：</span>
    <span class="pos">{article.number} / {total}</span>
  </a>
  {#if next}
    <a class="tb" href={articlePath(next.slug)}>
      {@render destination(next, '次の話：')}
      {@render symbol('M9 6l6 6-6 6')}
    </a>
  {:else}
    <span class="tb off" aria-hidden="true">{@render symbol('M9 6l6 6-6 6')}</span>
  {/if}
</nav>
