/**
 * /serban-hila.vcf: contactul lui Serban pentru agenda telefonului („Salvează contactul” de pe
 * cartea de vizită, BusinessCard.astro). Fișier static, generat la build; tipul și numele la
 * descărcare vin din public/_headers. Datele sunt cele publice de pe site (config/site.ts).
 */
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

export const prerender = true;

// vCard 3.0: înțeles de iOS, Android, Outlook și Gmail; rânduri CRLF, textul în UTF-8
const lines = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N;CHARSET=UTF-8:Hila;Șerban;;;',
  'FN;CHARSET=UTF-8:Șerban Hila',
  'ORG:Nova Visio Tech',
  'TITLE:Full-stack developer',
  `EMAIL;TYPE=INTERNET,WORK:${SITE.email}`,
  `TEL;TYPE=WORK,VOICE:${SITE.phone}`,
  `URL:${SITE.url}/en/serban-hila/`,
  `X-SOCIALPROFILE;TYPE=linkedin:${SITE.founder.linkedin}`,
  `X-SOCIALPROFILE;TYPE=github:${SITE.founder.github}`,
  'ADR;TYPE=WORK;CHARSET=UTF-8:;;;Sibiu;;;România',
  'END:VCARD',
];

export const GET: APIRoute = () =>
  new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
