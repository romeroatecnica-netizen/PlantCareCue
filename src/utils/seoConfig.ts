export const CANONICAL_ORIGIN = 'https://plantcarecue.bastelar.com' as const;

export const SUPPORTED_LANGS = ['en', 'es', 'fr', 'de', 'pt', 'ar', 'hi', 'ru', 'zh', 'ja'] as const;
export type LangCode = (typeof SUPPORTED_LANGS)[number];

export const LANG_LABELS: Record<LangCode, string> = {
  en: 'English (EN)',
  es: 'Español (ES)',
  fr: 'Français (FR)',
  de: 'Deutsch (DE)',
  pt: 'Português (PT)',
  ar: 'العربية (AR)',
  hi: 'हिन्दी (HI)',
  ru: 'Русский (RU)',
  zh: '中文 (ZH)',
  ja: '日本語 (JA)',
};

export function getCanonicalUrl(lang: LangCode): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export interface SeoSyncPayload {
  lang: LangCode;
  title: string;
  description: string;
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

export function syncDocumentSeo(payload: SeoSyncPayload): void {
  if (typeof document === 'undefined') return;

  const { lang, title, description, howToName, howToSteps, faqs } = payload;
  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  const updateHreflang = (hreflang: string, href: string) => {
    let link = document.head.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${hreflang}"]`
    );
    if (!link) {
      link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      document.head.appendChild(link);
    }
    link.href = href;
  };

  updateHreflang('x-default', getCanonicalUrl('en'));
  for (const code of SUPPORTED_LANGS) {
    updateHreflang(code, getCanonicalUrl(code));
  }

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'PlantCareCue',
        url: canonicalUrl,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        inLanguage: lang,
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'HowTo',
        name: howToName,
        inLanguage: lang,
        step: howToSteps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  let ldScript = document.getElementById('plantcarecue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'plantcarecue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLdGraph);
}
