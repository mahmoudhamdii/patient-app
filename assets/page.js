// Draws the page from PAGE, which its index.html sets: one hospital, or every
// hospital on the team page.
function el(tag, attrs, children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children || []) node.append(child);
  return node;
}

function icon(path) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', path);
  svg.append(p);
  return svg;
}

const DOWNLOAD_ICON = 'M12 4v11m0 0-4-4m4 4 4-4M5 19h14';

function ltr(text, mono) {
  return el('span', { class: mono ? 'ltr mono' : 'ltr', text });
}

function row(label, value) {
  const cell = el('td');
  cell.append(value);
  return el('tr', {}, [el('th', { scope: 'row', text: label }), cell]);
}

// The file name, allowed to wrap only after an underscore.
function fileName(name) {
  const box = el('div', { class: 'get__file' });
  name.split('_').forEach((part, index, parts) => {
    box.append(part + (index < parts.length - 1 ? '_' : ''));
    if (index < parts.length - 1) box.append(document.createElement('wbr'));
  });
  return box;
}

const KINDS = {
  test: { title: 'تيست', chip: 'Test', server: 'سيرفر التيست', note: 'يثبت بجانب نسخة اللايف.' },
  live: { title: 'لايف', chip: 'Live', server: 'سيرفر اللايف', note: 'الحجز والإلغاء هنا حقيقيان.' },
};

function buildCard(kind, build) {
  const { title, chip, server, note } = KINDS[kind];
  const head = el('div', { class: 'build__head' }, [
    el('h3', { text: title }),
    el('span', {
      class: kind === 'test' ? 'chip chip--test' : 'chip',
      text: build ? chip + ' · ' + build.version : chip,
    }),
  ]);
  if (!build) {
    return el('div', { class: 'build' }, [head, el('p', { class: 'none', text: 'لم تُرفع نسخة بعد.' })]);
  }
  return el('div', { class: 'build' }, [
    head,
    el('div', { class: 'get' }, [
      fileName(build.file),
      el('a', { class: 'btn', href: build.url, rel: 'noopener' }, [
        icon(DOWNLOAD_ICON),
        el('span', { text: 'تحميل' }),
      ]),
      el('p', { class: 'get__note', text: note + ' بعد التحميل افتح الملف واسمح بالتثبيت من هذا المصدر.' }),
    ]),
    el('div', {}, [
      el('h3', { text: 'تفاصيل النسخة' }),
      el('table', {}, [
        el('tbody', {}, [
          row('رقم الإصدار', ltr(build.version)),
          row('التاريخ', build.date),
          row('الوقت', build.time),
          row('حجم الملف', build.size),
          row('يعمل على', build.minAndroid),
          row('السيرفر', server),
          ...(build.branch ? [row('الفرع', ltr(build.branch + ' · ' + build.commit, true))] : []),
        ]),
      ]),
    ]),
  ]);
}

const APPS = [
  { key: 'patient', name: 'تطبيق المريض', english: 'Patient App' },
  { key: 'doctor', name: 'تطبيق الدكتور', english: 'Doctor App' },
  { key: 'hr', name: 'تطبيق الموظفين', english: 'HR App' },
];

function appPanel(app) {
  const { test, live, changes } = app;
  const parts = test || live
    ? [el('div', { class: 'builds' }, [buildCard('test', test), buildCard('live', live)])]
    : [el('p', { class: 'none', text: 'لم تُرفع نسخ من هذا التطبيق بعد.' })];
  if (changes.length) {
    parts.push(el('div', {}, [
      el('h3', { text: 'ما الجديد' }),
      el('ul', { class: 'changes' }, changes.map((text) => el('li', { text }))),
    ]));
  }
  return parts;
}

// The app the address names (…#doctor or …#<hospital>/doctor), or the first with a build.
function chosenApp(client, key) {
  return APPS.find((app) => app.key === key)
    || APPS.find(({ key }) => client[key].test || client[key].live) || APPS[0];
}

function appTabs(client, key) {
  const panel = el('div', { class: 'panel', id: 'panel', role: 'tabpanel' });
  const tabs = APPS.map((app) => {
    const tab = el('button', { type: 'button', role: 'tab', id: 'tab-' + app.key, 'aria-controls': 'panel' }, [
      app.name, el('span', { text: app.english }),
    ]);
    tab.addEventListener('click', () => {
      history.replaceState(null, '', '#' + (PAGE.team ? client.id + '/' : '') + app.key);
      open(app);
    });
    return tab;
  });
  function open(app) {
    tabs.forEach((tab, index) => {
      const selected = APPS[index] === app;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'tab-' + app.key);
    panel.replaceChildren(...appPanel(client[app.key]));
  }
  const list = el('div', { class: 'tabs', role: 'tablist', 'aria-label': 'التطبيقات' }, tabs);
  list.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    if (!step) return;
    const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });
  open(chosenApp(client, key));
  return [list, panel];
}

// Team page: the hospital's own link, to copy and send.
function sendLink(client) {
  const url = new URL('../' + client.page + '/', location.href.split('#')[0]).href;
  const button = el('button', { type: 'button', text: 'نسخ الرابط' });
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = 'تم النسخ';
    } catch {
      button.textContent = 'انسخه يدويًا';
    }
    setTimeout(() => { button.textContent = 'نسخ الرابط'; }, 2000);
  });
  return el('div', { class: 'send' }, [
    el('div', { class: 'send__text' }, [
      'رابط ' + client.short + ' للعميل: لا تظهر فيه بقية المستشفيات.',
      el('a', { href: url, target: '_blank', rel: 'noopener', text: url }),
    ]),
    button,
  ]);
}

function clientCard(client, key) {
  return el('section', { class: 'app' }, [
    el('div', { class: 'app__head' }, [
      el('div', { class: 'app__mark' }, [el('img', { src: client.logo, alt: '' })]),
      el('div', { class: 'app__names' }, [
        el('h2', { text: client.name }),
        el('div', { class: 'app__en', text: client.english }),
      ]),
    ]),
    ...(PAGE.team ? [sendLink(client)] : []),
    ...appTabs(client, key),
  ]);
}

function hasBuild(client) {
  return APPS.some(({ key }) => client[key].test || client[key].live);
}

function show() {
  const [first, second] = location.hash.slice(1).split('/');
  const { clients, team } = PAGE;
  const client = (team && (clients.find((c) => c.id === first) || clients.find(hasBuild))) || clients[0];
  document.getElementById('apps').replaceChildren(clientCard(client, team ? second : first));
  document.title = client.short + (team ? ' · Khabeer Apps' : '');
  for (const link of document.querySelectorAll('.jump a')) {
    if (link.hash === '#' + client.id) {
      link.setAttribute('aria-current', 'page');
      link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

if (PAGE.team) {
  document.getElementById('jump').append(...PAGE.clients.map((client) => {
    const link = el('a', { href: '#' + client.id, text: client.short });
    if (hasBuild(client)) link.prepend(el('span', { class: 'jump__dot', 'aria-hidden': 'true' }));
    return link;
  }));
}
addEventListener('hashchange', show);
show();
