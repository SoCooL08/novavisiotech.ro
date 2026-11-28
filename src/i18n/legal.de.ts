/** /de/rechtliches/: die deutsche Fassung von /legal/ (Datenschutz, AGB und Cookies). */
import { SITE } from '../config/site';
import { pageHref } from './config';
import type { LEGAL, LegalSection } from './legal';

const { company, cui, regCom, address } = SITE.legal;

export const LEGAL_DE: typeof LEGAL = {
  meta: {
    title: 'Rechtliches: Datenschutz und AGB | Nova Visio Tech',
    description:
      'Datenschutzerklärung, Allgemeine Geschäftsbedingungen und Cookie-Richtlinie von Nova Visio Tech, Agentur für Webdesign und Marketing in Hermannstadt (Sibiu).',
  },
  crumb: { label: 'Rechtliches', href: pageHref('legal', 'de') },
  hero: {
    eyebrow: 'Rechtliches',
    title: 'AGB,',
    accent: 'Datenschutz und Cookies.',
    lead: 'Kurz gesagt: Wir nutzen Ihre Daten nur, um Ihnen zu antworten und mit Ihnen zu arbeiten, verkaufen sie an niemanden und verfolgen Sie auf der Website nicht mit Analyse- oder Werbetools.',
  },
  updated: 'Zuletzt aktualisiert: 22. Oktober 2026',
  navAria: 'Abschnitte der Seite',
  company: {
    title: 'Firmendaten',
    rows: [
      { label: 'Firma', value: company },
      { label: 'Steuernummer (CUI)', value: cui },
      { label: 'Handelsregister-Nr.', value: regCom },
      { label: 'Sitz', value: address },
      { label: 'E-Mail', value: SITE.email },
      { label: 'Telefon', value: SITE.phoneDisplay },
    ],
  },
  sections: [
    {
      id: 'confidentialitate',
      label: 'Datenschutz',
      title: 'Datenschutzerklärung',
      intro: `Wie ${company} („Nova Visio Tech“, „wir“) Ihre personenbezogenen Daten erhebt, nutzt und schützt, gemäß Verordnung (EU) 2016/679 (DSGVO).`,
      articles: [
        {
          title: '1. Verantwortlicher',
          paragraphs: [
            `${company}, Steuernummer ${cui}, ${regCom}, mit Sitz in ${address}, Rumänien. Für alle Fragen zu Ihren Daten: ${SITE.email}.`,
          ],
        },
        {
          title: '2. Welche Daten wir erheben',
          list: [
            'Über das Kontaktformular: Ihren Namen, Ihre E-Mail, Ihre Telefonnummer (optional), die gewünschte Leistung und Ihre Nachricht.',
            'Wenn Sie uns auf WhatsApp oder per E-Mail schreiben oder anrufen: die Daten, die Sie uns schicken (Name, Telefonnummer, Nachricht).',
            'Technische Daten: IP-Adresse und Browsertyp, die Cloudflare für Hosting und Schutz der Website nutzt, und beim Absenden des Formulars Cloudflare Turnstile für die Spam-Prüfung.',
            'Ihre Spracheinstellung (Rumänisch, Englisch oder Deutsch), nur in Ihrem Browser gespeichert, nicht auf unseren Servern.',
            'Über den Speedtest: nur die Adresse der getesteten Website. Wir senden sie an Google PageSpeed Insights, das den Test durchführt, und das Ergebnis bleibt höchstens 30 Minuten im Speicher von Cloudflare. Wir speichern sie in keiner Datenbank und fragen nicht nach Ihren Kontaktdaten.',
            'Über das Abo der Artikel: Ihre E-Mail-Adresse. Wir nehmen sie erst in die Abonnentenliste (Resend) auf, nachdem Sie über die erhaltene E-Mail bestätigt haben; jede E-Mail enthält einen Abmeldelink, und nach der Abmeldung schreiben wir Ihnen nicht mehr.',
            'Über den Domain-Check: nur der gesuchte Name. Wir senden ihn an die Domain-Register (RoTLD für .ro, EURid für .eu, Verisign für .com), und das Ergebnis bleibt höchstens 10 Minuten im Speicher von Cloudflare. Wir speichern ihn nicht.',
            'Über den SEO-Check: nur die Adresse der geprüften Website. Wir öffnen ihre Startseite, robots.txt und Sitemap einmal, wie ein Besucher, und das Ergebnis bleibt höchstens 10 Minuten im Speicher von Cloudflare. Wir speichern die Adresse nicht.',
            'Über die Terminbuchung: Ihr Name, Ihre Telefonnummer oder E-Mail und Ihre Notiz sowie die gewählte Uhrzeit. Wir speichern sie bei Cloudflare (Durable Objects), 30 Tage nach dem Gespräch werden sie automatisch gelöscht; die Bestätigung wird über Resend verschickt.',
            'Über den KI-Assistenten der Website: die Nachrichten, die Sie ihm schreiben. Sie gehen an Anthropic (das Modell Claude), das die Antwort formuliert; wir speichern sie nicht, und Anthropic kann sie gemäß seiner Richtlinie höchstens 30 Tage aufbewahren. Schreiben Sie keine sensiblen personenbezogenen Daten in den Chat.',
            'Über das Kundenportal (/de/kundenportal/), nur für unsere Kunden: die E-Mail-Adresse, mit der wir zusammenarbeiten, für den Anmeldelink (über Resend). Projekt, Dateien und Raten dort stammen aus unserem Vertrag.',
            'Anonyme Geschwindigkeitsmessungen: wie schnell die Seite erschienen ist und wie schnell sie auf Eingaben reagiert hat (die Google-Kennzahlen LCP, INP, CLS), zusammen mit der Seitenadresse, dem Gerätetyp (Handy oder Computer), der Verbindungsart und dem Land. Ohne Cookies, ohne IP-Adresse und ohne Kennung, die Sie von anderen Besuchern unterscheidet; wir nutzen sie nur, damit die Website schnell bleibt. Gespeichert werden sie bei Cloudflare (Workers Analytics Engine).',
            'Zählung der Kontaktaufnahmen: Wenn Sie auf WhatsApp, unsere Telefonnummer oder unsere E-Mail-Adresse tippen oder das Formular senden, halten wir fest, dass das passiert ist, zusammen mit der Seite, der Stelle des Buttons auf der Seite, dem Anfang der von uns vorausgefüllten WhatsApp-Nachricht (zum Beispiel das gewählte Paket) oder der im Formular gewählten Leistung, dem Gerätetyp und dem Land. Wir speichern nicht, was Sie schreiben, Ihre Nummer, Ihre IP-Adresse, Cookies oder eine Kennung; so sehen wir, welche Seiten Anfragen bringen. Gespeichert wird das ebenfalls bei Cloudflare (Workers Analytics Engine).',
          ],
          after: [
            'Wir nutzen auf dieser Website weder Google Analytics noch Meta Pixel oder andere Tracking-Tools und erstellen keine Profile.',
          ],
        },
        {
          title: '3. Wozu wir sie nutzen und auf welcher Rechtsgrundlage',
          list: [
            'Um Ihnen zu antworten und Ihnen das angefragte Angebot zu schicken: vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und die Einwilligung, die Sie uns im Formular geben (lit. a).',
            'Um zusammenzuarbeiten, wenn Sie Kunde werden: Vertragserfüllung (lit. b).',
            'Um Website und Formular vor Spam und Angriffen zu schützen: unser berechtigtes Interesse (lit. f).',
            'Um zu wissen, wie schnell die Website ist und welche Seiten Anfragen bringen (die anonymen Messungen oben): unser berechtigtes Interesse (lit. f).',
            'Um gesetzliche Pflichten zu erfüllen, zum Beispiel Rechnungsstellung und Buchhaltung: rechtliche Verpflichtung (lit. c).',
          ],
        },
        {
          title: '4. Wie lange wir sie speichern',
          paragraphs: [
            'Anfragen, aus denen kein Projekt wird, löschen wir 12 Monate nach der letzten Nachricht. Werden Sie Kunde, speichern wir die Daten für die Dauer der Zusammenarbeit und danach so lange, wie es das Gesetz für Buchhaltungsunterlagen vorschreibt.',
          ],
        },
        {
          title: '5. An wen wir sie weitergeben',
          paragraphs: [
            'Wir verkaufen und vermieten Ihre Daten nicht. Zugriff haben nur Dienstleister, die uns beim Betrieb helfen, in unserem Auftrag und gemäß DSGVO:',
          ],
          list: [
            'Cloudflare: Hosting der Website, ihr Schutz und die Spam-Prüfung (Turnstile);',
            'der E-Mail-Anbieter, über den wir die Benachrichtigung über eine neue Anfrage erhalten, und unsere interne Anwendung zur Verwaltung von Anfragen (CRM);',
            'Google (PageSpeed Insights), nur die Adresse der Website, die Sie mit dem Speedtest prüfen;',
            'RoTLD, EURid und Verisign (die Register für .ro, .eu und .com), nur der Domainname, den Sie prüfen;',
            'Anthropic (Claude), nur die Nachrichten, die im KI-Assistenten der Website geschrieben werden;',
            'WhatsApp (Meta), nur wenn Sie uns dort schreiben.',
          ],
        },
        {
          title: '6. Übermittlungen außerhalb der EU',
          paragraphs: [
            'Einige Dienstleister können Daten auch außerhalb der Europäischen Union verarbeiten. In diesen Fällen erfolgt die Übermittlung auf Grundlage der in der DSGVO vorgesehenen Garantien, zum Beispiel der Standardvertragsklauseln oder des EU-US-Datenschutzrahmens.',
          ],
        },
        {
          title: '7. Ihre Rechte',
          paragraphs: [
            `Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch, und Sie können Ihre Einwilligung jederzeit widerrufen, ohne dass das Vorherige davon berührt wird. Schreiben Sie uns an ${SITE.email}; wir antworten innerhalb von höchstens einem Monat. Sie können sich auch bei der rumänischen Datenschutzbehörde (ANSPDCP) beschweren.`,
          ],
          links: [{ label: 'ANSPDCP: dataprotection.ro', href: 'https://www.dataprotection.ro/' }],
        },
        {
          title: '8. Datensicherheit',
          paragraphs: [
            'Die Website nutzt nur verschlüsselte Verbindungen (HTTPS), und Zugriff auf Anfragen haben nur die Teammitglieder, die daran arbeiten.',
          ],
        },
      ],
    },
    {
      id: 'termeni',
      label: 'AGB',
      title: 'Allgemeine Geschäftsbedingungen',
      intro: `Mit der Nutzung der Website ${SITE.url.replace('https://', '')} und der Leistungen von ${company} erklären Sie sich mit den folgenden Bedingungen einverstanden.`,
      articles: [
        {
          title: '1. Unsere Leistungen',
          paragraphs: [
            'Wir bieten die Entwicklung von Websites und Onlineshops, Wartung, Betreuung von Google-Ads- und Meta-Ads-Kampagnen, Social Media und die Optimierung des Google-Profils (Lokale Sichtbarkeit). Details, Preis und Fristen jedes Projekts werden in einem schriftlichen Angebot festgelegt, das beide Seiten annehmen.',
          ],
        },
        {
          title: '2. Preise und Zahlungen',
          paragraphs: [
            'Die Preise auf der Website sind Richtwerte; das endgültige Angebot wird schriftlich bestätigt. Nova Visio Tech ist nicht umsatzsteuerpflichtig, daher kommt zu den angezeigten Preisen keine Mehrwertsteuer hinzu.',
            'Projektpakete werden komplett oder in 3 zinslosen Raten bezahlt: Anzahlung bei Unterschrift, die zweite Rate zum Launch, die dritte nach 30 Tagen. Abonnements (Wartung, Werbung, Social Media, die Pakete mit Website inklusive) werden monatlich abgerechnet.',
          ],
        },
        {
          title: '3. Das Werbebudget',
          paragraphs: [
            'Bei Google Ads und Meta Ads ist unser Honorar vom Werbebudget getrennt. Das Budget wird direkt an Google oder Meta gezahlt und gehört vollständig dem Kunden.',
          ],
        },
        {
          title: '4. Eigentum und Rechte',
          paragraphs: [
            'Nach vollständiger Bezahlung gehört die gelieferte Website dem Kunden. Bei den Monatspaketen mit Website inklusive gehört die Website dem Kunden am Ende des Vertrags. Domain, Hosting und Werbekonten werden auf den Namen des Kunden registriert.',
            'Wir dürfen die Arbeit in unseren Referenzen zeigen, sofern nicht schriftlich etwas anderes vereinbart ist.',
          ],
        },
        {
          title: '5. Verantwortlichkeiten',
          paragraphs: [
            'Wir verpflichten uns, professionell und termingerecht zu liefern. Wir haften nicht für Verzögerungen durch fehlende Materialien oder fehlendes Feedback des Kunden oder durch Dienste Dritter (Hosting, Werbeplattformen). Wir garantieren weder Positionen bei Google noch eine bestimmte Zahl von Kunden: Die Ergebnisse hängen auch vom Markt, vom Budget und von den Plattformen ab.',
          ],
        },
        {
          title: '6. Streitigkeiten',
          paragraphs: [
            'Meinungsverschiedenheiten versuchen wir zuerst gütlich zu lösen. Gelingt das nicht, sind die Gerichte in Rumänien zuständig. Verbraucher können auch die alternative Streitbeilegung über die rumänische Verbraucherschutzbehörde ANPC nutzen.',
          ],
          links: [
            {
              label: 'ANPC: alternative Streitbeilegung',
              href: 'https://anpc.ro/ce-este-sal/',
            },
          ],
        },
        {
          title: '7. Änderungen',
          paragraphs: [
            'Wir können diese Bedingungen aktualisieren. Die gültige Fassung steht immer auf dieser Seite, mit dem Datum der letzten Aktualisierung.',
          ],
        },
      ],
    },
    {
      id: 'cookie-uri',
      label: 'Cookies',
      title: 'Cookie-Richtlinie',
      intro:
        'Cookies sind kleine Dateien, die eine Website in Ihrem Browser speichert. Unsere Website nutzt so wenige wie möglich.',
      articles: [
        {
          title: '1. Was wir nutzen',
          list: [
            'Wir nutzen keine Analyse- oder Marketing-Cookies (Google Analytics, Meta Pixel, Google Ads).',
            'Ihre Spracheinstellung speichern wir im lokalen Speicher Ihres Browsers (localStorage, Schlüssel „nvt-lang“), nur damit wir Ihnen nicht bei jedem Besuch eine andere Sprache vorschlagen.',
            'Cloudflare, das die Website hostet, kann unbedingt erforderliche Cookies für die Sicherheit und zur Unterscheidung von Menschen und Bots nutzen, zum Beispiel bei der Turnstile-Prüfung im Formular.',
            'Das Kundenportal verwendet ein einziges, unbedingt erforderliches Cookie: „nvt_portal“, das die Anmeldung nach dem Link aus der E-Mail 30 Tage lang aufrechterhält. Die Schaltfläche „Abmelden“ löscht es.',
          ],
        },
        {
          title: '2. Warum Sie kein Cookie-Banner sehen',
          paragraphs: [
            'Weil wir nur nutzen, was für den Betrieb und den Schutz der Website unbedingt nötig ist, brauchen wir Ihre Einwilligung nicht über ein Banner. Sollten wir je Analyse- oder Marketing-Tools hinzufügen, fragen wir vorher nach Ihrer Einwilligung und aktualisieren diese Seite.',
          ],
        },
        {
          title: '3. Wie Sie sie löschen',
          paragraphs: [
            'Sie können Cookies und lokalen Speicher jederzeit in den Einstellungen Ihres Browsers löschen (Chrome, Safari, Firefox, Edge). Die Website funktioniert weiter; nur Ihre Spracheinstellung geht verloren.',
          ],
        },
        {
          title: '4. Externe Websites',
          paragraphs: [
            'Links zu WhatsApp, Facebook, Instagram oder zu den Websites unserer Kunden in den Referenzen führen zu Websites mit eigenen Datenschutz- und Cookie-Richtlinien.',
          ],
        },
      ],
    },
  ] as LegalSection[],
};
