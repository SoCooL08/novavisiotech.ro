/**
 * /agentie-marketing-digital-sibiu/: pagina „Despre” (așa se numea și pe WordPress).
 * Fără fotografia lui Serban (decizia lui, oct 2026). Tehnologiile sunt cele de acum: site-uri codate.
 */
import type { BlockPage } from '../types';

const MESSAGE = 'Salut! Aș vrea să discutăm despre un proiect.';

export const despre: BlockPage = {
  meta: {
    title: 'Agenție marketing digital Sibiu | Despre Nova Visio Tech',
    description:
      'Despre Nova Visio Tech, agenție de marketing digital și web design din Sibiu: site-uri codate de la zero, campanii care aduc clienți și grijă pe termen lung.',
  },
  crumbs: [{ label: 'Despre noi', href: '/agentie-marketing-digital-sibiu/' }],
  hero: {
    eyebrow: 'Despre noi · agenție marketing digital Sibiu',
    title: 'Construim web cu grijă,',
    accent: 'nu pe bandă rulantă.',
    lead: 'Nu facem „site-uri de bifat”. Construim site-uri rapide și campanii care aduc clienți, apoi rămânem alături. Și vorbești direct cu omul care îți construiește site-ul, nu cu un call-center.',
    facts: [
      { value: 'Sibiu', label: 'sediul; lucrăm în toată țara' },
      { value: '9', label: 'proiecte livrate în portofoliu' },
      { value: '< 1 oră', label: 'timpul obișnuit de răspuns' },
    ],
    primary: { label: 'Scrie-ne pe WhatsApp', message: MESSAGE },
    secondary: { label: 'Vezi portofoliul', href: '/portofoliu/' },
  },
  blocks: [
    {
      type: 'founder',
      eyebrow: 'Povestea noastră',
      title: { main: 'De ce există', accent: 'Nova Visio Tech.' },
      text: 'Prea multe afaceri rămân cu un site făcut „pe repede înainte”: lent, abandonat după lansare, fără nimeni care să-l întrețină. Am pornit ca să schimbăm exact asta.',
      paragraphs: [
        'Nova Visio Tech s-a născut dintr-o frustrare simplă: vedeam zilnic site-uri frumoase la lansare, lăsate apoi de izbeliște, neactualizate, nesecurizate, fără nimeni la care să apelezi când ceva se strică.',
        'Așa că am construit un studio care nu doar creează site-uri, ci le și îngrijește. Un partener pe termen lung, nu un furnizor care livrează și dispare.',
        'Lucrăm cu puțini clienți deodată, intenționat. Fiecare proiect primește atenția pe care o merită: cod scris de la zero, optimizat, fără șabloane umflate.',
        'Suntem la început de drum, dar tocmai de aceea punem suflet în fiecare proiect.',
      ],
      name: 'Hila Șerban Mihai',
      role: 'Fondator și web developer',
      values: [
        {
          title: 'Precizie, nu complicație',
          text: 'Cod curat și structură solidă. Lucrurile simple, făcute impecabil, bat soluțiile complicate.',
        },
        {
          title: 'Comunicare fără jargon',
          text: 'Îți explicăm pe înțelesul tău și vorbești direct cu cine face munca.',
        },
        {
          title: 'Grijă pe termen lung',
          text: 'Nu livrăm și dispărem. Rămânem alături prin mentenanță, actualizări și suport.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Metodologia',
      title: { main: 'Procesul,', accent: 'în 4 etape.' },
      text: 'Nu ghicim. Lucrăm după un sistem clar, de la prima discuție până la lansare.',
      steps: [
        {
          title: 'Analiză și strategie',
          text: 'Înainte de orice pixel, înțelegem afacerea: piața, concurența și ce caută clienții tăi.',
        },
        {
          title: 'Design și structură',
          text: 'Structura paginilor și drumul vizitatorului. Aprobi cum arată înainte să scriem o linie de cod.',
        },
        {
          title: 'Dezvoltare',
          text: 'Site-uri scrise de la zero, pentru viteză și siguranță. Pentru magazine, Shopify sau WooCommerce.',
        },
        {
          title: 'Lansare și grijă',
          text: 'Verificări finale, SEO și lansare. Apoi rămânem alături prin mentenanță.',
        },
      ],
    },
    {
      type: 'stack',
      eyebrow: 'Tehnologii',
      title: { main: 'Construim pe', accent: 'o fundație solidă.' },
      text: 'Unelte alese pentru viteză, siguranță și ușurință în administrare.',
      groups: [
        { title: 'Site-uri codate', items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare'] },
        { title: 'Magazine online', items: ['Shopify', 'WooCommerce', 'Stripe', 'Netopia'] },
        { title: 'Design', items: ['Figma', 'UI / UX', 'Animații web'] },
        { title: 'Marketing și analiză', items: ['Google Ads', 'Meta Ads', 'Analytics', 'SEO'] },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Portofoliu',
      title: { main: 'Ce am construit', accent: 'până acum.' },
      text: 'Câteva dintre proiectele noastre.',
      clients: ['fideliana', 'sonnenhaus', 'maisonducil'],
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'related',
      eyebrow: 'Servicii',
      title: { main: 'Ce putem face', accent: 'pentru tine.' },
      services: ['web-design', 'magazin', 'google-ads', 'meta-ads', 'social-media', 'mentenanta'],
    },
  ],
  cta: {
    eyebrow: 'Hai să începem',
    title: 'Hai să vorbim.',
    text: 'Acum că ne cunoști, spune-ne pe scurt ce ai nevoie și primești o ofertă orientativă în câteva ore. Fără formulare lungi, fără obligații.',
    label: 'Scrie-ne pe WhatsApp',
    message: MESSAGE,
    secondary: { label: 'Vezi portofoliul', href: '/portofoliu/' },
  },
};
