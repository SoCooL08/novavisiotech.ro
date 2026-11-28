/** English texts for the apps (original: aplicatii.ts). Same structure and numbers as the Romanian. */
import type { AppTexts } from './aplicatii';

export const APP_UI_EN = {
  crumb: { label: 'Portfolio', href: '/en/portfolio/' },
  kicker: 'Our own app',
  facts: {
    audience: 'Made for',
    where: 'Where',
    platforms: 'Platforms',
    stack: 'Built with',
  },
  platforms: 'iOS, Android and web',
  visit: 'Visit the app’s website',
  newTab: '(opens in a new tab)',
  idea: 'Have an app idea?',
  ideaMessage: (name: string) =>
    `Hi! I saw the ${name} app in your portfolio and I have an app idea too.`,
  features: { eyebrow: 'What it does', title: { main: 'What the app', accent: 'does.' } },
  screens: {
    eyebrow: 'Screens',
    title: { main: 'Inside', accent: 'the app.' },
    note: 'Real screenshots from the app, with demo data.',
  },
  why: { eyebrow: 'The story', title: { main: 'Why', accent: 'we built it.' } },
  engineering: {
    eyebrow: 'Under the hood',
    title: { main: 'How it’s', accent: 'built.' },
    text: 'For anyone who wants to see the code too: numbers counted in the repo and three technical decisions, each with its place in the code.',
    problem: 'The problem',
    solution: 'The solution',
    where: 'In the code',
    next: 'What’s next',
    note: 'Counted in the repo on 27 November 2026.',
  },
  nav: { aria: 'The other app', next: 'The other app' },
  cta: {
    eyebrow: 'Your app',
    title: 'Got an idea?',
    text: 'Tell us what you want to build. We’ll tell you honestly whether it needs an app, a website or something simpler.',
    label: 'Message us on WhatsApp',
  },
  card: { open: 'See the app', shotAlt: (name: string) => `Screen from the ${name} app` },
};

export const APPS_TEXT_EN: Record<string, AppTexts> = {
  'mai-e-loc': {
    meta: {
      title: 'Mai e loc?: our pickup football app | Nova Visio Tech',
      description:
        'Mai e loc? is our app for small-sided football in Sibiu: see how many spots are left in a game, join on your own and pay only for your spot.',
    },
    tagline: 'Sports app · small-sided football',
    status: 'In development · launching in Sibiu',
    pitch: 'See how many spots are left in a game, join on your own and pay only for your spot.',
    summary:
      'Mai e loc? (“Any spots left?”) shows the games in town that still have free spots. You join on your own with one tap, pay only your share and stop chasing people to make up a team.',
    audience: 'Players without a fixed team, and sports venues',
    where: 'Sibiu, then all of Romania',
    features: [
      {
        title: 'Games with free spots',
        text: 'Time, place and how many players are still needed, at a glance. The same for mountain hikes.',
      },
      {
        title: 'Join with one tap',
        text: 'A game is confirmed once 12 players are in. If not enough people join, it doesn’t go ahead.',
      },
      {
        title: 'Pay only for your spot',
        text: 'Not the whole pitch: the price is split between everyone in the game.',
      },
      {
        title: 'A ticket that works offline',
        text: 'The ticket has a QR code and works without signal at the pitch entrance.',
      },
      {
        title: 'Football first, then more sports',
        text: 'We start with 6 v 6 on Sibiu’s artificial pitches. Padel, tennis, basketball, volleyball and mountain hikes come next.',
      },
    ],
    screens: [
      'The game is full: 12 of 12 players, so the game is confirmed',
      'Home: the games in town that still have free spots',
      'The match ticket, with a QR code that works offline',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'SQL migrations' },
        { value: '77', label: 'RLS policies in Postgres' },
        { value: '634', label: 'pgTAP assertions across 31 files' },
        { value: '4', label: 'shared packages in a monorepo (Turborepo)' },
      ],
      items: [
        {
          title: 'Same court, same time: impossible',
          problem:
            'Bookings come from the app, the web panel and the venue owner’s phone. Two overlapping ones on the same court would mean two teams at the gate.',
          solution:
            'The rule lives in the database, not in app code: an exclusion constraint (btree_gist) rejects any active booking that overlaps on the same court, whoever writes it.',
          where: 'supabase/migrations/20261109000004_rezervari.sql',
        },
        {
          title: 'The last spot in a match',
          problem: 'Two players tap the last free spot in the same second.',
          solution:
            'Joining is a Postgres function that locks the match row (SELECT … FOR UPDATE): the first one gets in, the second lands on the waitlist. In the same place, a reliability score decides who can join matches paid at the venue.',
          where: 'supabase/migrations/20261110000009_gamificare.sql · join_lobby',
        },
        {
          title: 'The ticket works without signal',
          problem: 'There’s often no signal at the pitch entrance, and the queue won’t wait.',
          solution:
            'The ticket is saved on the phone, with an 8-character code without 0, O, 1, I and L, so nothing gets mixed up when typed. The owner scans it with the camera or a USB reader, and the server answers: checked in, already scanned, too early or too late.',
          where: 'supabase/migrations/20261110000012_bilet.sql · apps/mobile/src/data/ticket.ts',
        },
      ],
      next: 'Online payment through Stripe Connect: venue accounts are already in the data model, but until payment goes live, players pay at the venue. Then the launch in Sibiu.',
    },
    why: {
      quote: '“When two players are missing, the game is off.”',
      paragraphs: [
        'I’ve played football in tournaments, in leagues and on full-size pitches. And I always ran into the same problem: getting the people together.',
        'I built Mai e loc? to bring together people who share the same passion, so nobody stays home just because their friends are busy on Thursday night.',
      ],
    },
  },
  'azi-pot': {
    meta: {
      title: 'Azi Pot: an app for therapy centres | Nova Visio Tech',
      description:
        'Azi Pot is our app for children’s therapy centres: session data logged live, even offline, progress parents can see, and the insurance file ready.',
    },
    tagline: 'App for therapy centres',
    status: 'Coming soon to the App Store and Google Play',
    pitch:
      'Therapists log data during the session, parents see the progress and the insurance file builds itself.',
    summary:
      'Azi Pot (“Today I can”) is an app for children’s therapy centres (ABA, speech therapy, special education): therapists log data during the session, parents see the progress and the monthly file for the Romanian health insurance (CAS) builds itself.',
    audience: 'ABA centres, speech therapy and special education practices',
    where: 'All of Romania',
    features: [
      {
        title: 'Sessions logged on the spot',
        text: 'Two taps per trial: the prompt level and Correct / Incorrect. It works offline too; data syncs when the signal is back.',
      },
      {
        title: 'Progress and reports',
        text: 'Independent success rate for every program, charts over the latest sessions and a monthly PDF report for parents.',
      },
      {
        title: 'The insurance file, without late nights',
        text: 'The CAS annexes, the activity log and the monthly sheets come from data the centre already has.',
      },
      {
        title: 'Parents see the progress',
        text: 'With an invite code, a parent sees only their own child: what was worked on, homework and the next session.',
      },
      {
        title: 'Children’s data, kept safe',
        text: 'Servers in the European Union, encrypted data on the tablet, role-based access and the personal ID number kept on the server only.',
      },
    ],
    screens: [
      'The therapist’s day: today’s sessions and what needs attention',
      'A session: prompt level and Correct / Incorrect in one tap',
      'Progress on each program, with charts drawn automatically',
      'The child’s screen: questions with the mascot, no “you lost”',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'SQL migrations' },
        { value: '94', label: 'RLS policies in Postgres' },
        { value: '32', label: 'pgTAP test files for the database' },
        { value: '51', label: 'test files in the app (Jest)' },
      ],
      items: [
        {
          title: 'Sessions work without internet',
          problem:
            'Signal is weak in many therapy rooms, and a therapist can’t wait for a server in the middle of a session.',
          solution:
            'Everything is written to SQLite on the tablet first and goes into a queue. The sync engine pushes first and only then pulls, incrementally by (updated_at, key), with a 120-second overlap. A transient error stops the round; a permanent one marks only its own row, so it doesn’t block the rest of the queue.',
          where: 'app/src/sync/engine.ts',
        },
        {
          title: 'Data encrypted on the tablet',
          problem: 'A tablet left behind in a room must not turn into a leak of children’s data.',
          solution:
            'The local database is SQLite compiled with SQLCipher. The 256-bit key is generated at random on first launch and lives in the Keychain or Keystore, on that device only; PRAGMA key is the first statement after opening, otherwise the file would be treated as unencrypted.',
          where: 'app/src/db/expo-driver.ts · app/src/lib/secure-storage.ts',
        },
        {
          title: 'The CNP never reaches the tablet',
          problem:
            'Reimbursement from the national health insurance house (CAS) needs the child’s personal numeric code (CNP), the most sensitive data in the app.',
          solution:
            'The CNP lives only on the server, in a table that never syncs to the tablet. A function in a private schema validates it (13 digits, date of birth, check digit), and the 94 RLS policies give each role only what it’s allowed to see.',
          where: 'supabase/migrations/20261115120000_cas.sql',
        },
      ],
      next: 'Publishing to the App Store and Google Play, then the first centres using it in sessions.',
    },
    why: {
      quote: '“Less paperwork, more time for the children.”',
      paragraphs: [
        'In many centres, session data goes on paper first, then into Excel, and the insurance file gets done in the evening at the end of the month.',
        'Azi Pot moves everything into the session: therapists log once, and the charts, the parent report and the insurance file all come from the same data.',
      ],
    },
  },
};

export const APPS_HOME_EN = {
  eyebrow: 'NVT Lab · our own apps',
  title: { main: 'We build', accent: 'our own apps too.' },
  text: 'Alongside our clients’ websites, we are building two apps of our own from scratch, and we show them as they grow.',
  now: 'Now building',
  link: { label: 'Step into the Lab', href: '/en/lab/' },
  pulse: {
    label: 'Built in public',
    live: 'Live from GitHub',
    commits: { one: '1 commit', few: '{n} commits', many: '{n} commits' },
    span: '{c} in {d} days, across the three projects',
    week: '{c} in the last 7 days',
    app: 'last commit {t} · {n} today',
    today: '{c} today, across the three projects',
    site: 'Latest on the site, {t}:',
  },
};
