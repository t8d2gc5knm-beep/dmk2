import { SITE } from './site';

/** Costruisce un nodo Service schema.org per una pagina servizio. */
export function service(opts: {
  name: string;
  description: string;
  serviceType?: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType ?? opts.name,
    areaServed: SITE.areas,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE.legalName,
      url: 'https://www.dmk2.it',
    },
    url: opts.url,
  };
}

/** Costruisce un nodo FAQPage schema.org da una lista di domande/risposte. */
export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}
