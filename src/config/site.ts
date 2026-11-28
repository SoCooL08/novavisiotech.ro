/** Datele firmei, folosite în meta, JSON-LD, footer și CTA-uri. Le schimbi aici o singură dată. */
export const SITE = {
  name: 'Nova Visio Tech',
  url: 'https://novavisiotech.ro',
  locale: 'ro_RO',
  lang: 'ro-RO',
  city: 'Sibiu',
  country: 'RO',
  phone: '+40756160973',
  phoneDisplay: '+40 756 160 973',
  whatsapp: 'https://wa.me/40756160973',
  email: 'contact@novavisiotech.ro',
  facebook: 'https://www.facebook.com/novavisiotech',
  instagram: 'https://www.instagram.com/novavisiotech/',
  tiktok: 'https://www.tiktok.com/@novavisiotech',
  linkedin: 'https://www.linkedin.com/company/novavisiotech/',
  /**
   * Profilul de Google verificat (Strada Gutuilor, 9 recenzii la 27 nov 2026), cel din linkul de
   * recenzie g.page/r/CXjeCv8mR0qQEBM. Există și un duplicat nerevendicat (cid 13015400335102194890):
   * nu-l folosi.
   */
  google: 'https://www.google.com/maps?cid=10397200922551443064',
  founder: {
    name: 'Serban Hila',
    linkedin: 'https://www.linkedin.com/in/serban-hila/',
    github: 'https://github.com/SoCooL08',
    /** Copia publică a codului site-ului (fără istoric), generată de un script local. */
    repo: 'https://github.com/SoCooL08/novavisiotech.ro',
  },
  legal: {
    company: 'NOVA VISIO TECH S.R.L.',
    cui: '49985265',
    regCom: 'J2024000831329',
    address: 'Str. Gutuilor nr. 23, Sibiu',
  },
  defaultDescription:
    'Agenție de web design din Sibiu: site-uri de prezentare, magazine online, Google Ads, Meta Ads și mentenanță. Site-uri rapide, care aduc clienți reali.',
} as const;

/** Link WhatsApp cu mesaj precompletat. */
export const waLink = (text: string) => `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/**
 * Indexarea e oprită până la lansare: fiecare preview are noindex și robots.txt cu Disallow.
 * Producția o pornește cu variabila de build PUBLIC_INDEXABLE=true în Cloudflare, la lansare; build-urile
 * altor branch-uri decât main rămân noindex oricum (astro.config.mjs). Pașii: docs/LANSARE.md.
 */
export const INDEXABLE = import.meta.env.PUBLIC_INDEXABLE === 'true';
