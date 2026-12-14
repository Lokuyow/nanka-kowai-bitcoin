import dictionary from '../../static/i18n-en.js';
import { ARTICLES, HOME, SITE_ABBR, SITE_TITLE, siteUrl } from './site.js';

const LICENSE_URL = 'https://creativecommons.org/publicdomain/zero/1.0/';
const AUTHOR_URL = 'https://lokuyow.github.io/';
const REPO_URL = 'https://github.com/Lokuyow/nanka-kowai-bitcoin';

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();

function author(lang) {
  return {
    '@type': 'Person',
    name: lang === 'en' ? 'Lokuyow' : 'ロクヨウ',
    url: AUTHOR_URL
  };
}

function siteName(lang) {
  return lang === 'en' ? dictionary[SITE_TITLE] : SITE_TITLE;
}

function stripHtml(html, lang) {
  return String(html)
    .replace(/<br\s*\/?>/gi, lang === 'en' ? ' ' : '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveAnswerText(answerHtml, lang) {
  if (!answerHtml) return null;
  if (lang !== 'en') return stripHtml(answerHtml, lang);
  const key = norm(answerHtml);
  const translated = dictionary[key] ?? dictionary[key.replace(/<br\s*\/>/g, '<br>')];
  return translated ? stripHtml(translated, 'en') : null;
}

export function homeStructuredData(lang = 'ja') {
  const url = siteUrl('', lang);
  const description = lang === 'en' ? dictionary[HOME.description] : HOME.description;
  const person = author(lang);

  const website = {
    '@type': 'WebSite',
    '@id': url + '#website',
    url,
    name: siteName(lang),
    ...(lang === 'ja' ? { alternateName: SITE_ABBR } : {}),
    description,
    inLanguage: lang,
    author: person,
    license: LICENSE_URL,
    sameAs: [REPO_URL]
  };

  const collectionPage = {
    '@type': 'CollectionPage',
    '@id': url + '#webpage',
    url,
    name: lang === 'en' ? dictionary[SITE_TITLE] : SITE_TITLE + '（' + SITE_ABBR + '）',
    description,
    inLanguage: lang,
    isPartOf: { '@id': url + '#website' },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: url + 'ogp.png',
      width: 1200,
      height: 630
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: ARTICLES.length,
      itemListElement: ARTICLES.map((article) => ({
        '@type': 'ListItem',
        position: article.number,
        name: lang === 'en' ? dictionary[article.title] : article.title,
        url: siteUrl(article.slug + '/', lang)
      }))
    }
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [website, collectionPage]
  };
}

export function articleStructuredData({ article, layer, answerHtml, lang = 'ja' }) {
  const homeUrl = siteUrl('', lang);
  const url = siteUrl(article.slug + '/', lang);
  const headline = lang === 'en' ? article.shareEn.title : article.title;
  const description = lang === 'en' ? dictionary[article.description] : article.description;
  const sectionName = lang === 'en' ? dictionary[layer.title] : layer.title;
  const person = author(lang);

  const graph = [
    {
      '@type': ['Article', 'LearningResource'],
      '@id': url + '#article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url
      },
      url,
      headline,
      description,
      inLanguage: lang,
      articleSection: sectionName,
      image: {
        '@type': 'ImageObject',
        url: url + 'ogp.png',
        width: 1200,
        height: 630
      },
      author: person,
      publisher: person,
      isPartOf: {
        '@type': 'WebSite',
        '@id': homeUrl + '#website',
        name: siteName(lang),
        url: homeUrl
      },
      isAccessibleForFree: true,
      license: LICENSE_URL
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: siteName(lang),
          item: homeUrl
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: headline,
          item: url
        }
      ]
    }
  ];

  if (!article.openQuestion) {
    const answerText = resolveAnswerText(answerHtml, lang);
    if (answerText) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: headline,
            acceptedAnswer: {
              '@type': 'Answer',
              text: answerText
            }
          }
        ]
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
