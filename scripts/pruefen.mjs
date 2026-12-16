// Prüft links.json, bevor etwas live geht: node scripts/pruefen.mjs
import { readFileSync, existsSync } from 'node:fs';

const fehler = [];
let daten;
try {
  daten = JSON.parse(readFileSync('links.json', 'utf8'));
} catch (e) {
  console.error('links.json ist kein gültiges JSON: ' + e.message);
  process.exit(1);
}

const STATUS = ['live', 'test', 'bald'];
const ICONS = ['discord', 'twitch', 'youtube', 'tiktok', 'instagram', 'facebook', 'android', 'knoxx', 'knoxxfit'];
const VORSCHAU = { twitch: ['kanal'], youtube: ['kanal_id'], tiktok: ['name'], instagram: ['beitrag'], facebook: ['seite'] };
const html = readFileSync('index.html', 'utf8');
const ids = new Set();

if (!daten.profil?.name) fehler.push('profil.name fehlt');
if (!Array.isArray(daten.bereiche) || !daten.bereiche.length) fehler.push('bereiche fehlt oder leer');

for (const [bi, b] of (daten.bereiche || []).entries()) {
  const wo = `bereiche[${bi}]`;
  if (!b.titel) fehler.push(`${wo}: titel fehlt`);
  if (!Array.isArray(b.eintraege)) { fehler.push(`${wo}: eintraege fehlt`); continue; }
  for (const [ei, e] of b.eintraege.entries()) {
    const w = `${wo}.eintraege[${ei}] (${e.id || e.titel || '?'})`;
    if (!e.id) fehler.push(`${w}: id fehlt`);
    else if (ids.has(e.id)) fehler.push(`${w}: id doppelt`);
    else ids.add(e.id);
    if (!e.titel) fehler.push(`${w}: titel fehlt`);
    if (!STATUS.includes(e.status)) fehler.push(`${w}: status muss ${STATUS.join(', ')} sein`);
    try {
      const u = new URL(e.url);
      if (u.protocol !== 'https:') fehler.push(`${w}: url muss mit https:// anfangen`);
    } catch { fehler.push(`${w}: url ungültig`); }
    if (e.icon && !ICONS.includes(e.icon)) fehler.push(`${w}: icon unbekannt (erlaubt: ${ICONS.join(', ')})`);
    if (e.icon && !['knoxx', 'knoxxfit'].includes(e.icon) && !html.includes(`id="i-${e.icon}"`)) fehler.push(`${w}: icon ${e.icon} fehlt in index.html`);
    if (e.bild && !existsSync(e.bild)) fehler.push(`${w}: bild ${e.bild} gibt es nicht`);
    if (e.farbe && !/^#[0-9a-fA-F]{6}$/.test(e.farbe)) fehler.push(`${w}: farbe muss wie #9146FF aussehen`);
    if (e.vorschau) {
      const pflicht = VORSCHAU[e.vorschau.art];
      if (!pflicht) fehler.push(`${w}: vorschau.art muss ${Object.keys(VORSCHAU).join(', ')} sein`);
      else for (const f of pflicht) if (!e.vorschau[f]) fehler.push(`${w}: vorschau.${f} fehlt`);
      if (e.vorschau.art === 'youtube' && !/^UC[\w-]{22}$/.test(e.vorschau.kanal_id || '')) fehler.push(`${w}: vorschau.kanal_id muss mit UC anfangen (24 Zeichen)`);
      if (e.vorschau.art === 'youtube' && e.vorschau.liste && !['shorts', 'videos', 'alle'].includes(e.vorschau.liste)) fehler.push(`${w}: vorschau.liste muss shorts, videos oder alle sein`);
      if (e.vorschau.art === 'instagram' && !/^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/?$/.test(e.vorschau.beitrag || '')) fehler.push(`${w}: vorschau.beitrag muss ein Instagram-Beitragslink sein (https://www.instagram.com/p/…/)`);
    }
    if (/\b(token|secret|passwort|password|api[_-]?key)\b/i.test(JSON.stringify(e))) fehler.push(`${w}: sieht nach Geheimnis aus, das gehört nicht hierher`);
  }
}
if (daten.profil?.bild && !existsSync(daten.profil.bild)) fehler.push(`profil.bild ${daten.profil.bild} gibt es nicht`);

const sichtbar = (daten.bereiche || []).flatMap(b => b.eintraege || []).filter(e => ['live', 'test'].includes(e.status));
if (fehler.length) {
  console.error('Fehler in links.json:\n- ' + fehler.join('\n- '));
  process.exit(1);
}
console.log(`links.json ok: ${ids.size} Einträge, ${sichtbar.length} sichtbar.`);
