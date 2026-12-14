import { ARTICLES, HOME, LAYERS, SITE_ABBR, SITE_TITLE, siteUrl } from '../../lib/site.js';
import dictionary from '../../../static/i18n-en.js';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
  const lines = [
    `# ${SITE_TITLE}（${SITE_ABBR}） / ${HOME.shareEn.title}`,
    '',
    `> ${HOME.description}`,
    `> ${HOME.shareEn.text}`,
    '',
    `- URL (JA): ${siteUrl('', 'ja')}`,
    `- URL (EN): ${siteUrl('', 'en')}`,
    `- Sitemap: ${siteUrl('sitemap.xml', 'ja')}`,
    '- License: CC0 1.0 Universal',
    '',
    '## 日本語（Japanese）'
  ];

  for (const layer of LAYERS) {
    lines.push('', `### 第${layer.number}層: ${layer.title}`, `${layer.description}`, '');
    for (const article of ARTICLES.filter((item) => item.layer === layer.number)) {
      lines.push(`- [${article.title}](${siteUrl(article.slug + '/', 'ja')}): ${article.description}`);
    }
  }

  lines.push('', '## English');

  for (const layer of LAYERS) {
    const layerTitleEn = dictionary[layer.title] ?? layer.title;
    const layerDescEn = dictionary[layer.description] ?? layer.description;
    lines.push('', `### Layer ${layer.number}: ${layerTitleEn}`, `${layerDescEn}`, '');
    for (const article of ARTICLES.filter((item) => item.layer === layer.number)) {
      const titleEn = article.shareEn?.title ?? dictionary[article.title] ?? article.title;
      const descEn = article.shareEn?.text ?? dictionary[article.description] ?? article.description;
      lines.push(`- [${titleEn}](${siteUrl(article.slug + '/', 'en')}): ${descEn}`);
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' }
  });
}
