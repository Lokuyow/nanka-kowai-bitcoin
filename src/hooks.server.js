import { BASE_PATH } from './lib/site.js';
import { translateHtml } from './lib/translate-html.js';

// 英語版（/en/）は、本文もビルド時に英語にして、スクリプトを読まないクローラーにも英語のページとして伝える。
export async function handle({ event, resolve }) {
  if (!event.url.pathname.startsWith(BASE_PATH + 'en/')) return resolve(event);
  return resolve(event, {
    transformPageChunk: ({ html }) => {
      const result = translateHtml(html.replace('<html lang="ja">', '<html lang="en" data-page-lang="en">'), BASE_PATH);
      for (const key of new Set(result.missing)) {
        console.warn(`[i18n] ${event.url.pathname}: ビルド時に訳せなかった文言: ${key}`);
      }
      return result.html;
    }
  });
}
