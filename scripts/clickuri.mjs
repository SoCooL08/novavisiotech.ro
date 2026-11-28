/**
 * Raportul conversațiilor pornite de pe site (setul Analytics Engine `nvt_clickuri`, scris de
 * /api/click/ și de formular): câte click-uri pe WhatsApp, telefon și email și câte formulare
 * trimise, pe pagini, zone și mesaje.
 *
 *   CF_API_TOKEN=… node scripts/clickuri.mjs [zile=30]
 *
 * Tokenul: dash.cloudflare.com → My Profile → API Tokens → Create Token → Custom, cu permisiunea
 * Account → Account Analytics → Read (doar atât). Nu intră în repo și nici în Worker.
 */
const ACCOUNT = process.env.CF_ACCOUNT_ID;
const TOKEN = process.env.CF_API_TOKEN;
const days = Math.max(1, Math.min(90, Number(process.argv[2]) || 30));
if (!TOKEN) {
  console.error('Lipsește CF_API_TOKEN (vezi comentariul de la începutul fișierului).');
  process.exit(1);
}

async function sql(query) {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/analytics_engine/sql`,
    { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: query },
  );
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return (await res.json()).data;
}

const since = `timestamp > NOW() - INTERVAL '${days}' DAY`;
/** `cols` = coloanele afișate (blobN AS nume), `group` = numele lor; `n` ține cont de eșantionare. */
const by = (cols, group, limit = 15) =>
  sql(
    `SELECT ${cols}, SUM(_sample_interval) AS n FROM nvt_clickuri WHERE ${since} ` +
      `GROUP BY ${group} ORDER BY n DESC LIMIT ${limit} FORMAT JSON`,
  );

const show = (title, rows) => {
  console.log(`\n${title}`);
  if (!rows.length) return console.log('  (nimic)');
  for (const r of rows) {
    const { n, ...rest } = r;
    console.log(`  ${String(n).padStart(4)}  ${Object.values(rest).join(' · ') || '—'}`);
  }
};

console.log(`Conversații pornite de pe novavisiotech.ro, ultimele ${days} zile`);
show('Pe tip', await by('blob1 AS tip', 'tip'));
show('Pe pagini', await by('blob2 AS pagina, blob1 AS tip', 'pagina, tip'));
show('Pe zone ale paginii', await by('blob3 AS zona, blob1 AS tip', 'zona, tip'));
show('Mesajul WhatsApp sau serviciul din formular', await by('blob4 AS mesaj', 'mesaj', 10));
show('Telefon (m) sau calculator (d)', await by('blob5 AS dispozitiv', 'dispozitiv'));
show('Țări', await by('blob6 AS tara', 'tara', 8));
