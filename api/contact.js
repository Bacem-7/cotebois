// Fichier contact: nom (société) + numéro + service + photo
const fs = require('fs');
const path = require('path');
const P = require('../profile.js');

const tx = v => (v && typeof v === 'object') ? (v.fr || Object.values(v)[0] || '') : (v || '');
const esc = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const fold = l => { const o = []; while (l.length > 75) { o.push(l.slice(0, 75)); l = ' ' + l.slice(75); } o.push(l); return o.join('\r\n'); };

module.exports = (req, res) => {
  const name = (P.company || `${P.firstName} ${P.lastName}`).trim();
  const L = ['BEGIN:VCARD', 'VERSION:3.0', `N:;${esc(name)};;;`, `FN:${esc(name)}`];
  if (tx(P.title)) L.push(`TITLE:${esc(tx(P.title))}`);                 // métier / activité
  if (P.phone) L.push(`TEL;TYPE=CELL,VOICE:${String(P.phone).replace(/[\s-]/g, '')}`);
  const services = (P.services || []).map(tx).filter(Boolean).join(' · ');
  if (services) L.push(`NOTE:${esc(services)}`);                         // liste des services
  try { // photo (images/photo.jpg), ignorée si absente ou > 250 Ko
    const b = fs.readFileSync(path.join(__dirname, '..', 'images', 'photo.jpg'));
    if (b.length < 250000) L.push('PHOTO;ENCODING=b;TYPE=JPEG:' + b.toString('base64'));
  } catch (e) {}
  L.push('END:VCARD');

  res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
  res.setHeader('Content-Disposition', `inline; filename="${name.replace(/[^\w]+/g, '_')}.vcf"`);
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(L.map(fold).join('\r\n') + '\r\n');
};
