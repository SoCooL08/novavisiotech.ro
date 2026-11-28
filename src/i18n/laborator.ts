/**
 * /laborator/ (+ /en/lab/, /de/labor/): aplicațiile proprii, „construite în public” (27 nov 2026,
 * Serban: „vreau să pun pe site treaba cu aplicațiile”). Cifrele și ce s-a schimbat vin din istoricul
 * real al codului (commit-urile de pe main din repo-urile maieloc și azipot, fără merge-uri), citit
 * pe 27 nov 2026: Mai e loc? 228 de la 9 nov (51 în 21–27 nov), Azi Pot 333 de la 14 nov (173 în
 * 21–27 nov). Când se actualizează, se schimbă cifrele, data și listele „săptămâna asta” în toate
 * limbile (parity verifică cifrele). Nicio dată de lansare până nu o confirmă Serban.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

export interface LabTexts {
  meta: { title: string; description: string };
  crumb: string;
  hero: { eyebrow: string; title: string; accent: string; lead: string };
  facts: { value: string; label: string }[];
  /** Sub cifre: de unde vin și când au fost citite. */
  source: string;
  /** Etapele, la fel pentru toate aplicațiile. */
  stages: { title: string; items: string[]; now: string; done: string; next: string };
  week: { title: string; range: string };
  /** Pe aplicație (id-urile din data/aplicatii.ts): etapa curentă (index în stages.items) și noutățile. */
  apps: Record<string, { stage: number; commits: string; changes: string[] }>;
  links: { page: string; list: string; site: string; newTab: string };
  follow: { title: string; text: string; label: string };
  cta: { eyebrow: string; title: string; text: string; label: string; message: string };
}

const RO: LabTexts = {
  meta: {
    title: 'Laboratorul: aplicații construite în public | Nova Visio Tech',
    description:
      'Mai e loc? și Azi Pot, construite de la zero sub ochii tuturor: în ce etapă e fiecare, ce s-a schimbat săptămâna asta și cum intri pe lista de lansare.',
  },
  crumb: 'Laboratorul',
  hero: {
    eyebrow: 'Laboratorul · construim în public',
    title: 'Aplicațiile noastre,',
    accent: 'construite sub ochii tăi.',
    lead: 'Nu îți arătăm doar rezultatul final. Aici vezi în ce etapă e fiecare aplicație și ce am schimbat săptămâna asta, luat din istoricul real al codului.',
  },
  facts: [
    { value: '2', label: 'aplicații în lucru, de la zero' },
    { value: '561', label: 'modificări salvate în cod, din 9 noiembrie' },
    { value: '224', label: 'doar în ultima săptămână' },
  ],
  source: 'Cifrele vin din istoricul codului (commit-uri), citit pe 27 noiembrie 2026.',
  stages: {
    title: 'Unde suntem',
    items: ['Idee', 'Prototip', 'Construcție', 'Test cu primii oameni', 'Lansare'],
    now: 'acum',
    done: 'gata',
    next: 'urmează',
  },
  week: { title: 'Ce s-a schimbat săptămâna asta', range: '21–27 noiembrie' },
  apps: {
    'mai-e-loc': {
      stage: 2,
      commits: '51 de modificări în cod săptămâna asta',
      changes: [
        '„Fă echipele”: aplicația împarte jucătorii în echipe echilibrate, după nivelul fiecăruia.',
        '„Ore ieftine” în Joacă, „De făcut” pe Acasă (cu votul de după meci) și „Revanșa”.',
        'Lista bazelor sportive se încarcă mai repede.',
        'Politica de confidențialitate, termenii și fișele pentru App Store și Google Play.',
      ],
    },
    'azi-pot': {
      stage: 2,
      commits: '173 de modificări în cod săptămâna asta',
      changes: [
        'Mărimea textului din Setări (Normal, Mare, Foarte mare), pentru cine citește greu pe telefon.',
        'Fără internet, aplicația spune pe loc că nu e conexiune și se reîncarcă singură când revine.',
        'Confetti pentru copil la finalul fiecărui joc, oprit pentru cine a ales mișcare redusă.',
        'O ședință în care nu s-a notat nimic nu mai poate ajunge pe factură din greșeală.',
      ],
    },
  },
  links: {
    page: 'Vezi aplicația',
    list: 'Intră pe lista de lansare',
    site: 'Site-ul aplicației',
    newTab: '(se deschide într-o filă nouă)',
  },
  follow: {
    title: 'Jurnalul, episod cu episod',
    text: 'Pe Instagram arătăm cum se construiesc: ce merge, ce nu iese din prima și de ce schimbăm ceva.',
    label: 'Urmărește-ne pe Instagram',
  },
  cta: {
    eyebrow: 'Ai o idee?',
    title: 'Îți construim aplicația la fel.',
    text: 'Pornim de la problema pe care o rezolvi, îți arătăm un prototip pe care îl poți apăsa și abia apoi scriem cod.',
    label: 'Spune-ne ideea',
    message: 'Salut! Am văzut Laboratorul și am o idee de aplicație. Putem vorbi 20 de minute?',
  },
};

const EN: LabTexts = {
  meta: {
    title: 'The Lab: apps built in public | Nova Visio Tech',
    description:
      'Mai e loc? and Azi Pot, built from scratch in plain sight: what stage each one is at, what changed this week and how to join the launch list.',
  },
  crumb: 'The Lab',
  hero: {
    eyebrow: 'The Lab · building in public',
    title: 'Our own apps,',
    accent: 'built where you can see.',
    lead: 'We don’t just show you the finished product. Here you see what stage each app is at and what we changed this week, taken from the real history of the code.',
  },
  facts: [
    { value: '2', label: 'apps in the works, from scratch' },
    { value: '561', label: 'changes saved in the code since 9 November' },
    { value: '224', label: 'in the last week alone' },
  ],
  source: 'The numbers come from the code history (commits), read on 27 November 2026.',
  stages: {
    title: 'Where we are',
    items: ['Idea', 'Prototype', 'Building', 'Testing with first users', 'Launch'],
    now: 'now',
    done: 'done',
    next: 'next',
  },
  week: { title: 'What changed this week', range: '21–27 November' },
  apps: {
    'mai-e-loc': {
      stage: 2,
      commits: '51 code changes this week',
      changes: [
        '“Make the teams”: the app splits players into balanced teams, based on each player’s level.',
        '“Cheap hours” in Play, a to-do list on Home (with the post-match vote) and “Rematch”.',
        'The list of sports venues loads faster.',
        'The privacy policy, the terms and the App Store and Google Play listings.',
      ],
    },
    'azi-pot': {
      stage: 2,
      commits: '173 code changes this week',
      changes: [
        'Text size in Settings (Normal, Large, Extra large), for anyone who struggles to read on a phone.',
        'Without internet, the app says right away there’s no connection and reloads itself when it’s back.',
        'Confetti for the child at the end of every game, turned off for anyone who chose reduced motion.',
        'A session where nothing was noted can no longer end up on an invoice by mistake.',
      ],
    },
  },
  links: {
    page: 'See the app',
    list: 'Join the launch list',
    site: 'The app’s website',
    newTab: '(opens in a new tab)',
  },
  follow: {
    title: 'The journal, episode by episode',
    text: 'On Instagram we show how they’re built: what works, what doesn’t on the first try and why we change things.',
    label: 'Follow us on Instagram',
  },
  cta: {
    eyebrow: 'Got an idea?',
    title: 'We’ll build your app the same way.',
    text: 'We start from the problem you solve, show you a prototype you can tap through, and only then write code.',
    label: 'Tell us your idea',
    message: 'Hi! I saw the Lab and I have an app idea. Can we talk for 20 minutes?',
  },
};

const DE: LabTexts = {
  meta: {
    title: 'Das Labor: Apps, öffentlich gebaut | Nova Visio Tech',
    description:
      'Mai e loc? und Azi Pot, von Grund auf und vor aller Augen gebaut: in welcher Phase jede App ist, was sich diese Woche geändert hat und wie Sie auf die Startliste kommen.',
  },
  crumb: 'Das Labor',
  hero: {
    eyebrow: 'Das Labor · öffentlich gebaut',
    title: 'Unsere eigenen Apps,',
    accent: 'vor Ihren Augen gebaut.',
    lead: 'Wir zeigen Ihnen nicht nur das fertige Ergebnis. Hier sehen Sie, in welcher Phase jede App ist und was wir diese Woche geändert haben, direkt aus dem echten Verlauf des Codes.',
  },
  facts: [
    { value: '2', label: 'Apps in Arbeit, von Grund auf' },
    { value: '561', label: 'gespeicherte Änderungen im Code seit dem 9. November' },
    { value: '224', label: 'allein in der letzten Woche' },
  ],
  source: 'Die Zahlen stammen aus dem Verlauf des Codes (Commits), gelesen am 27. November 2026.',
  stages: {
    title: 'Wo wir stehen',
    items: ['Idee', 'Prototyp', 'Entwicklung', 'Test mit ersten Nutzern', 'Start'],
    now: 'jetzt',
    done: 'fertig',
    next: 'als Nächstes',
  },
  week: { title: 'Was sich diese Woche geändert hat', range: '21.–27. November' },
  apps: {
    'mai-e-loc': {
      stage: 2,
      commits: '51 Änderungen im Code diese Woche',
      changes: [
        '„Teams bilden“: Die App teilt die Spieler nach ihrem Niveau in ausgeglichene Teams auf.',
        '„Günstige Stunden“ unter Spielen, eine To-do-Liste auf der Startseite (mit der Abstimmung nach dem Spiel) und „Revanche“.',
        'Die Liste der Sportstätten lädt schneller.',
        'Datenschutzerklärung, Nutzungsbedingungen und die Einträge für App Store und Google Play.',
      ],
    },
    'azi-pot': {
      stage: 2,
      commits: '173 Änderungen im Code diese Woche',
      changes: [
        'Textgröße in den Einstellungen (Normal, Groß, Sehr groß), für alle, die auf dem Handy schlecht lesen.',
        'Ohne Internet sagt die App sofort, dass keine Verbindung besteht, und lädt neu, sobald sie zurück ist.',
        'Konfetti für das Kind am Ende jedes Spiels, ausgeschaltet bei reduzierter Bewegung.',
        'Eine Sitzung ohne Notizen landet nicht mehr versehentlich auf einer Rechnung.',
      ],
    },
  },
  links: {
    page: 'Zur App',
    list: 'Auf die Startliste',
    site: 'Website der App',
    newTab: '(öffnet in einem neuen Tab)',
  },
  follow: {
    title: 'Das Tagebuch, Folge für Folge',
    text: 'Auf Instagram zeigen wir, wie sie entstehen: was funktioniert, was nicht auf Anhieb klappt und warum wir etwas ändern.',
    label: 'Folgen Sie uns auf Instagram',
  },
  cta: {
    eyebrow: 'Sie haben eine Idee?',
    title: 'Wir bauen Ihre App genauso.',
    text: 'Wir starten beim Problem, das Sie lösen, zeigen Ihnen einen Prototyp zum Durchtippen und schreiben erst dann Code.',
    label: 'Idee schildern',
    message: 'Hallo! Ich habe das Labor gesehen und eine App-Idee. Können wir 20 Minuten sprechen?',
  },
};

assertParity(RO, EN, 'en', 'laboratorul');
assertParity(RO, DE, 'de', 'laboratorul');

const BY_LOCALE: Record<Locale, LabTexts> = { ro: RO, en: EN, de: DE };
export const lab = (locale: Locale): LabTexts => BY_LOCALE[locale];
