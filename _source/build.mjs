// Writes the team page and one page per hospital from builds.mjs. A hospital's
// page holds its own data only, so it neither shows nor loads the others. The
// team page is encrypted with the password in password.txt, which stays out of
// this public repo.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLIENTS, TEAM_PAGE, UPDATED } from './builds.mjs';

const source = path.dirname(fileURLToPath(import.meta.url));
const site = path.dirname(source);
const TEAM_PASSWORD = fs.readFileSync(path.join(source, 'password.txt'), 'utf8').trim();
const pages = [TEAM_PAGE, ...CLIENTS.map((client) => client.page)];
const ids = ['team', ...CLIENTS.map((client) => client.id)];

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">`;

const html = ({ title, assets, body }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<title>${title}</title>
${FONTS}
<link rel="stylesheet" href="${assets}/page.css">
</head>
<body>
${body}
</body>
</html>
`;

const band = (title, line) => `<header class="band">
  <div class="band__in">
    <div>
      <h1>${title}</h1>
      <p>${line}</p>
    </div>
  </div>
</header>`;

const logo = (client) => fs.readFileSync(path.join(source, 'logos', `${client.id}.png`));

/** The team page's data, readable only with the password (`unlock` in page.js). */
function lock(json) {
  const rounds = 1_000_000;
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(TEAM_PASSWORD, salt, rounds, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([cipher.update(json, 'utf8'), cipher.final(), cipher.getAuthTag()]);
  return JSON.stringify({
    salt: salt.toString('base64'), iv: iv.toString('base64'), rounds, data: data.toString('base64'),
  });
}

/** What a page needs to draw a hospital; branch and commit are the team's. */
function forPage(client, team) {
  const build = (b) => b && (team ? b : { ...b, branch: undefined, commit: undefined });
  const app = (a) => ({ ...a, test: build(a.test), live: build(a.live) });
  return {
    id: client.id,
    page: team ? client.page : undefined,
    short: client.short,
    name: client.name,
    english: client.english,
    logo: team ? `data:image/png;base64,${logo(client).toString('base64')}` : 'logo.png',
    patient: app(client.patient),
    doctor: app(client.doctor),
    hr: app(client.hr),
  };
}

function write(folder, { title, head, clients, team, footer }) {
  const target = path.join(site, folder);
  fs.mkdirSync(target, { recursive: true });
  if (!team) fs.writeFileSync(path.join(target, 'logo.png'), logo(clients[0]));
  const data = JSON.stringify({ team, clients: clients.map((c) => forPage(c, team)) }, null, 1)
    .replaceAll('<', '\\u003c');
  fs.writeFileSync(path.join(target, 'index.html'), html({
    title,
    assets: '../assets',
    body: `${head}

<main id="apps"></main>

<footer>${footer} آخر تحديث للصفحة: ${UPDATED}.</footer>

<script>${team ? `let PAGE = null; const LOCKED = ${lock(data)};` : `let PAGE = ${data};`}</script>
<script src="../assets/page.js"></script>`,
  }));
}

// A page whose folder was renamed goes away with its old link.
for (const name of fs.readdirSync(site)) {
  const ours = ids.some((id) => new RegExp(`^${id}-[a-z0-9]{8}$`).test(name));
  if (ours && !pages.includes(name)) fs.rmSync(path.join(site, name), { recursive: true });
}

write(TEAM_PAGE, {
  title: 'Khabeer Apps',
  head: band('Khabeer Apps', 'صفحة الفريق: كل المستشفيات، ولكل مستشفى تطبيق المريض والدكتور والموظفين'),
  clients: CLIENTS,
  team: true,
  footer: 'هذه الصفحة للفريق فقط، لا ترسل رابطها للعملاء.',
});
for (const client of CLIENTS) {
  write(client.page, {
    title: client.short,
    head: band('تطبيقات أندرويد', 'نسخ تطبيقات المستشفى: تيست ولايف'),
    clients: [client],
    team: false,
    footer: 'النسخ المعروضة هنا للتجربة.',
  });
}

// The bare address, an old link and a wrong one name no hospital.
for (const [file, assets] of [['index.html', 'assets'], ['404.html', '/patient-app/assets']]) {
  fs.writeFileSync(path.join(site, file), html({
    title: 'تطبيقات أندرويد',
    assets,
    body: `${band('تطبيقات أندرويد', 'صفحة تحميل النسخ')}

<main>
  <p class="none">افتح الرابط الخاص بالمستشفى كما وصلك. إذا كان الرابط قديمًا أو لا يعمل، فاطلب الرابط الجديد ممن أرسله إليك.</p>
</main>`,
  }));
}
console.log(pages.join('\n'));
