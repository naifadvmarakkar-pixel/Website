#!/usr/bin/env node
/* Static site generator for Al Hulool Legal Consultancy.
   Renders src/ templates + data into dist/, then compiles Tailwind. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const C = require('./src/config');
const services = require('./src/data/services');
const { items: updates, reviewed } = require('./src/data/updates');

const OUT = path.join(__dirname, 'dist');
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const i18n = (key, text, tag = 'span', cls = '') =>
  `<${tag} data-i18n="${key}"${cls ? ` class="${cls}"` : ''}>${esc(text)}</${tag}>`;
const icon = (name, cls = '', extra = '') =>
  `<span class="material-symbols-outlined ${cls}"${extra} aria-hidden="true">${name}</span>`;

const tel = `tel:${C.phoneE164}`;
const wa = `https://wa.me/${C.whatsapp}`;
const mail = `mailto:${C.email}`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.mapsQuery)}`;
const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(C.mapsQuery)}&z=16&output=embed`;

// Shared class strings
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian';
const btn = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change ${focus}`;
const btnPrimary = `${btn} bg-dark-primary text-dark-on-primary hover:bg-gold-bright`;
const btnWa = `${btn} bg-success text-on-success hover:bg-[#21804A]`;
const btnOutline = `${btn} border border-gold text-gold hover:bg-gold-soft`;
const card = 'h-full flex flex-col gap-3 p-6 rounded bg-dark-surface-container-lowest border border-dark-outline-variant';
const wrap = 'max-w-7xl mx-auto px-4 md:px-6';
const kicker = 'font-label text-label-lg text-gold mb-2';
const h2 = 'font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance';
const lead = 'font-body text-body-md text-dark-on-surface-variant mt-3 text-pretty';

const monogram = (w = 30, h = 34) => `<svg width="${w}" height="${h}" viewBox="0 0 36 42" fill="none" aria-hidden="true">
  <polygon points="18,2 21,5 18,8 15,5" fill="#D4AF37"/>
  <path d="M15 11H21M18 11V31M15 31H21" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="square"/>
  <path d="M5 16H11M8 16V38M5 38H11" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="square"/>
  <path d="M25 16H31M28 16V38M25 38H31" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="square"/>
  <path d="M8 27Q18 21.5 28 27" stroke="#D4AF37" stroke-width="2.3" fill="none"/>
</svg>`;

/* ---------- Shell ---------- */
function nav(base, active) {
  const home = base ? `${base}index.html` : '';
  const items = [
    ['navHome', 'Home', `${home}#top`, 'home'],
    ['navAbout', 'About Us', `${home}#how-we-work`, 'about'],
    ['navServices', 'Services', `${home}#services`, 'services'],
    ['navUpdates', 'Legal Updates', `${home}#legal-updates`, 'updates'],
    ['navContact', 'Contact', `${home}#location`, 'contact'],
  ];
  const desktop = items
    .map(([k, t, href, id]) =>
      id === active
        ? `<a href="${href}" aria-current="page" class="font-label text-label-lg text-gold border-b-2 border-gold pb-1">${i18n(k, t)}</a>`
        : `<a href="${href}" class="font-label text-label-lg text-dark-on-surface-variant hover:text-gold transition-colors duration-state-change pb-1 border-b-2 border-transparent">${i18n(k, t)}</a>`)
    .join('\n          ');
  const mobile = items
    .map(([k, t, href, id]) =>
      `<a href="${href}" class="py-2 font-label text-label-lg ${id === active ? 'text-gold' : 'text-dark-on-surface-variant hover:text-gold'}">${i18n(k, t)}</a>`)
    .join('\n          ');
  return { desktop, mobile };
}

function header(base, active) {
  const n = nav(base, active);
  const langBtn = (code) =>
    `<button type="button" data-lang-btn="${code}" aria-pressed="${code === 'en'}" class="px-2.5 py-1 rounded-sm text-label-sm font-label transition-colors duration-state-change hover:text-gold ${code === 'en' ? 'bg-gold text-obsidian' : 'text-dark-on-surface-variant'}" lang="${code}">${code.toUpperCase()}</button>`;
  return `<a href="#main" class="skip-link">Skip to content</a>
  <header class="sticky top-0 z-40 bg-dark-surface-container-lowest/95 backdrop-blur border-b border-dark-outline-variant">
    <div class="bg-obsidian border-b border-dark-outline-variant">
      <div class="${wrap} py-2 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-4 text-body-sm">
          <span class="inline-flex items-center gap-1.5 font-mono text-mono-sm tabular-nums text-dark-on-surface-variant">
            ${icon('schedule', 'text-body-md text-gold')}
            ${i18n('hoursShort', 'Mon–Thu 10 AM–5 PM · Sat 10 AM–1 PM')}
          </span>
          <span class="hidden md:inline-flex items-center gap-1.5 text-dark-on-surface-variant">
            ${icon('location_on', 'text-body-md text-gold')}
            ${i18n('servingShort', 'Serving Dubai, Sharjah, Ajman & RAK')}
          </span>
        </div>
        <div class="flex items-center gap-1" role="group" aria-label="Language">
          ${['en', 'ar', 'ml', 'hi'].map(langBtn).join('\n          ')}
        </div>
      </div>
    </div>

    <div class="${wrap} py-4 flex items-center justify-between gap-6">
      <a href="${base}index.html" class="flex items-center gap-3 rounded-sm ${focus}" aria-label="${esc(C.nameEn)} — home">
        <div class="w-12 h-12 rounded-sm bg-obsidian border border-gold flex items-center justify-center shrink-0">${monogram()}</div>
        <div class="flex flex-col">
          <span class="font-body text-body-sm text-gold leading-tight" dir="rtl" lang="ar">${C.nameAr}</span>
          <span class="font-label text-label-sm text-gold uppercase tracking-wider leading-tight mt-0.5">${esc(C.nameEn)}</span>
        </div>
      </a>

      <nav class="hidden lg:flex items-center gap-7" aria-label="Primary">
          ${n.desktop}
      </nav>

      <div class="flex items-center gap-3">
        <a href="${tel}" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-sm text-gold font-label text-label-lg hover:bg-dark-surface-container transition-colors duration-state-change ${focus}">
          ${icon('call', 'text-title-md')}
          <span class="font-mono text-mono-sm" dir="ltr">${esc(C.phoneDisplay)}</span>
        </a>
        <a href="${base ? base + 'index.html' : ''}#book-consultation" class="hidden md:inline-flex ${btnPrimary}">${i18n('ctaBook', 'Book Consultation')}</a>
        <button type="button" id="menu-toggle" aria-controls="mobile-menu" aria-expanded="false" aria-label="Menu" class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change ${focus}">
          ${icon('menu', 'text-title-lg')}
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="hidden lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-lowest px-4 py-4">
      <nav class="flex flex-col gap-1" aria-label="Mobile">
          ${n.mobile}
        <div class="pt-3 flex flex-col gap-2">
          <a href="${base ? base + 'index.html' : ''}#book-consultation" class="${btnPrimary}">${i18n('ctaBook', 'Book Consultation')}</a>
          <a href="${tel}" class="${btnOutline}">${icon('call', 'text-title-md')}<span dir="ltr">${esc(C.phoneDisplay)}</span></a>
        </div>
      </nav>
    </div>
  </header>`;
}

function footer(base) {
  const home = base ? `${base}index.html` : '';
  const link = (k, t, href) =>
    `<a href="${href}" class="font-body text-body-sm text-dark-on-surface-variant hover:text-gold transition-colors duration-state-change">${i18n(k, t)}</a>`;
  return `<footer class="bg-obsidian border-t border-gold">
    <div class="${wrap} py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
      <div class="md:col-span-5 flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-sm bg-charcoal border border-gold flex items-center justify-center shrink-0">${monogram(26, 30)}</div>
          <div class="flex flex-col">
            <p class="font-body text-body-sm text-gold leading-tight" dir="rtl" lang="ar">${C.nameAr}</p>
            <p class="font-label text-label-sm text-gold uppercase tracking-wider leading-tight mt-0.5">${esc(C.nameEn)}</p>
          </div>
        </div>
        ${i18n('footerTagline', 'Your rights. Our mission. Legal consultancy for individuals, families and businesses across Dubai, Sharjah, Ajman and Ras Al Khaimah.', 'p', 'font-body text-body-sm text-dark-on-surface-variant max-w-sm text-pretty')}
      </div>
      <div class="md:col-span-3 flex flex-col gap-2">
        ${i18n('footerPages', 'Pages', 'p', 'font-label text-label-lg text-gold mb-1')}
        ${link('navHome', 'Home', `${home}#top`)}
        ${link('navAbout', 'About Us', `${home}#how-we-work`)}
        ${link('navServices', 'Services', `${home}#services`)}
        ${link('navUpdates', 'Legal Updates', `${home}#legal-updates`)}
        ${link('navContact', 'Contact', `${home}#location`)}
      </div>
      <div class="md:col-span-4 flex flex-col gap-2">
        ${i18n('footerContact', 'Languages & Contact', 'p', 'font-label text-label-lg text-gold mb-1')}
        <p class="font-body text-body-sm text-dark-on-surface-variant">English · <span lang="ar">العربية</span> · <span lang="ml">മലയാളം</span> · <span lang="hi">हिन्दी</span></p>
        <a href="${mail}" class="font-body text-body-sm text-dark-on-surface-variant hover:text-gold">${esc(C.email)}</a>
        <a href="${tel}" class="font-mono text-mono-sm text-dark-on-surface-variant hover:text-gold" dir="ltr">${esc(C.phoneDisplay)}</a>
        <p class="font-body text-body-sm text-dark-on-surface-variant">${esc(C.address)}</p>
      </div>
    </div>
    <div class="border-t border-dark-outline-variant">
      <div class="${wrap} py-4 flex flex-wrap items-center justify-between gap-2 text-body-sm text-dark-on-surface-variant">
        <p>© <span id="year">${new Date().getFullYear()}</span> ${esc(C.nameEn)}. All rights reserved.</p>
        ${i18n('disclaimer', 'The content of this website is general information and does not constitute legal advice.', 'p')}
      </div>
    </div>
  </footer>

  <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" class="fixed bottom-5 end-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-success text-on-success shadow-lg shadow-black/40 hover:bg-[#21804A] transition-colors duration-state-change ${focus}">
    ${icon('chat', 'text-title-lg')}
    ${i18n('ctaWhatsapp', 'WhatsApp Us', 'span', 'font-label text-label-lg hidden sm:inline')}
  </a>`;
}

function page({ title, description, urlPath, base = '', active, body, jsonld }) {
  const canonical = `${C.siteUrl}/${urlPath}`.replace(/\/index\.html$/, '/');
  return `<!DOCTYPE html>
<html lang="en" dir="ltr" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#0A0A0B">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant:wght@500;600;700&family=PT+Sans:wght@400;700&family=Spline+Sans+Mono:wght@400;500&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+Malayalam:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <link rel="stylesheet" href="${base}assets/css/styles.css">
  ${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body>
  <div class="min-h-screen flex flex-col">
  ${header(base, active)}
  <main id="main" class="flex-1">
${body}
  </main>
  ${footer(base)}
  </div>
  <script src="${base}assets/js/main.js" defer></script>
</body>
</html>
`;
}

/* ---------- Home sections ---------- */
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: C.nameEn,
  alternateName: C.nameAr,
  url: C.siteUrl,
  description: 'UAE legal consultancy serving individuals and companies in English, Arabic, Malayalam, and Hindi.',
  email: C.email,
  ...(C.phoneE164 !== '+971000000000' ? { telephone: C.phoneE164 } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sheikha Mhara Building, Al Nahda St, Al Twar 5',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  areaServed: ['Dubai', 'Sharjah', 'Ajman', 'Ras Al Khaimah'],
  availableLanguage: ['English', 'Arabic', 'Malayalam', 'Hindi'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '10:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '13:00' },
  ],
};

const homeFaqs = [
  ['In which languages can I consult with you?', 'Consultations are available in English, Arabic, Malayalam and Hindi, either in person at our office in Al Twar 5, Dubai, or by telephone, video call or WhatsApp.'],
  ['Do you act for clients outside Dubai?', 'Yes. Our office is in Dubai, and we advise individual and corporate clients across Dubai, Sharjah, Ajman and Ras Al Khaimah.'],
  ['Can you assist urgently with a police case, travel ban or returned cheque?', 'Yes. For time-sensitive matters, contact us directly on WhatsApp so that our team can establish the facts and advise on the immediate next steps.'],
  ['What should I bring to my first consultation?', 'Please bring a copy of your Emirates ID or passport, together with any contracts, notices, correspondence or court documents relevant to your matter. If you are consulting remotely, these can be shared securely in advance.'],
  ['Will my information be kept confidential?', 'Yes. All information and documents you share with us are treated in the strictest confidence and used solely for the purpose of advising you.'],
  ['Do I need to visit the office in person?', 'Not necessarily. Many matters can be reviewed and advised on remotely. Where original documents or signatures are required, we will let you know in advance.'],
];

function faqList(items, group) {
  return `<div class="flex flex-col divide-y divide-dark-outline-variant border-y border-dark-outline-variant">
${items
  .map(
    ([q, a], i) => `            <details name="${group}" class="group py-5"${i === 0 ? ' open' : ''}>
              <summary class="flex items-center justify-between gap-4 cursor-pointer list-none rounded-sm ${focus}">
                <span class="font-title text-title-md text-dark-on-surface">${esc(q)}</span>
                ${icon('expand_more', 'text-title-lg text-gold shrink-0 transition-transform duration-state-change group-open:rotate-180')}
              </summary>
              <p class="pt-3 pe-8 font-body text-body-md text-dark-on-surface-variant text-pretty">${esc(a)}</p>
            </details>`
  )
  .join('\n')}
          </div>`;
}

function home() {
  const stat = (ic, value, valueKey, label, labelKey, fill) => `
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-sm bg-gold-soft border border-dark-outline-variant text-gold flex items-center justify-center shrink-0">${icon(ic, `text-headline-sm${fill ? ' icon-fill' : ''}`)}</div>
            <div>
              ${valueKey ? i18n(valueKey, value, 'p', 'font-headline text-headline-md text-gold') : `<p class="font-headline text-headline-md text-gold tabular-nums" dir="ltr">${esc(value)}</p>`}
              ${labelKey ? i18n(labelKey, label, 'p', 'font-body text-body-sm text-dark-on-surface-variant') : `<p class="font-body text-body-sm text-dark-on-surface-variant">${esc(label)}</p>`}
            </div>
          </div>`;

  const serviceCards = services
    .map(
      (s) => `
            <a href="services/${s.slug}.html" class="group h-full flex flex-col justify-between gap-4 p-6 rounded bg-dark-surface-container-lowest border border-dark-outline-variant transition-colors duration-state-change hover:border-gold hover:bg-dark-surface-container ${focus}">
              <div class="flex items-start justify-between gap-3">
                <div class="w-11 h-11 rounded-sm bg-gold-soft text-gold flex items-center justify-center shrink-0">${icon(s.icon, 'text-title-lg')}</div>
                ${icon('arrow_forward', 'flip-rtl text-title-md text-dark-outline group-hover:text-gold transition-colors duration-state-change')}
              </div>
              <div class="flex flex-col gap-1.5">
                <h3 class="font-headline text-headline-sm text-dark-on-surface">${esc(s.title)}</h3>
                <p class="font-body text-body-sm text-dark-on-surface-variant text-pretty">${esc(s.short)}</p>
              </div>
            </a>`
    )
    .join('');

  const principles = [
    ['record_voice_over', 'Advice in your language', 'Consultations in English, Arabic, Malayalam and Hindi, so that every detail of your matter is understood and nothing is lost in translation.'],
    ['fact_check', 'Candid assessment', 'We review your documents and set out your options, likely timelines, costs and risks plainly before you decide how to proceed.'],
    ['handshake', 'Resolution-focused', 'Where a negotiated outcome serves you better, we pursue it firmly. Where proceedings are necessary, we prepare thoroughly.'],
    ['lock', 'Strict confidentiality', 'Every consultation, document and communication is handled in the strictest confidence, for private and corporate clients alike.'],
  ]
    .map(
      ([ic, t, d], i) => `
          <article class="${card}">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-mono-sm text-gold">0${i + 1}</span>
              ${icon(ic, 'text-title-md text-gold')}
            </div>
            <h3 class="font-headline text-headline-sm text-dark-on-surface">${t}</h3>
            <p class="font-body text-body-sm text-dark-on-surface-variant text-pretty">${d}</p>
          </article>`
    )
    .join('');

  const updateCards = updates
    .map(
      (u) => `
            <article class="${card}">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-sm bg-gold-soft text-gold-bright font-label text-label-sm uppercase">${esc(u.tag)}</span>
                <span class="font-mono text-mono-sm text-dark-on-surface-variant">${esc(u.when)}</span>
              </div>
              <h3 class="font-headline text-headline-sm text-dark-on-surface text-balance">${esc(u.title)}</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant text-pretty">${esc(u.summary)}</p>
              <ul class="flex flex-col gap-2 border-t border-dark-outline-variant pt-3">
${u.points.map((pt) => `                <li class="flex items-start gap-2 font-body text-body-sm text-dark-on-surface">${icon('check', 'text-body-md text-gold mt-0.5 shrink-0')}<span>${esc(pt)}</span></li>`).join('\n')}
              </ul>
              <a href="${wa}?text=${encodeURIComponent(`Hello, I would like advice on: ${u.title}`)}" target="_blank" rel="noopener noreferrer" class="mt-auto pt-2 inline-flex items-center gap-1.5 font-label text-label-lg text-gold hover:text-gold-bright">
                <span>Discuss how this affects you</span>${icon('arrow_forward', 'flip-rtl text-title-md')}
              </a>
            </article>`
    )
    .join('');

  const steps = [
    ['chat_bubble_outline', 'Tell us about your matter', `Contact us by WhatsApp, telephone or email at ${C.email}, indicating your preferred language and a brief outline of the issue.`],
    ['event_available', 'Schedule your consultation', 'Meet us at our office in Al Twar 5 or consult remotely by telephone or video, Monday to Thursday or on Saturday.'],
    ['gavel', 'Receive a clear plan of action', 'We set out your legal position, your options and the recommended next steps, with a transparent view of timelines and costs.'],
  ]
    .map(
      ([ic, t, d], i) => `
            <article class="${card}">
              <div class="flex items-center justify-between gap-3">
                <span class="font-label text-label-sm text-gold uppercase">Step ${i + 1}</span>
                ${icon(ic, 'text-title-md text-gold')}
              </div>
              <h3 class="font-headline text-headline-sm text-dark-on-surface">${t}</h3>
              <p class="font-body text-body-sm text-dark-on-surface-variant text-pretty">${esc(d)}</p>
            </article>`
    )
    .join('');

  const contactRow = (ic, label, content) => `
              <div class="flex items-start gap-3">
                ${icon(ic, 'text-title-lg text-gold mt-0.5')}
                <div>
                  <p class="font-title text-title-md text-dark-on-surface">${label}</p>
                  ${content}
                </div>
              </div>`;

  const body = `
    <!-- HERO -->
    <section id="top" class="bg-dark-surface border-b border-dark-outline-variant">
      <div class="${wrap} py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div class="lg:col-span-7 flex flex-col gap-6">
          <div class="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-gold-soft border border-gold text-gold-bright">
            ${icon('verified_user', 'text-body-md text-gold')}
            ${i18n('heroBadge', 'Legal Consultancy · Dubai, United Arab Emirates', 'span', 'font-label text-label-sm')}
          </div>
          ${i18n('heroTagline', 'Your rights. Our mission.', 'h1', 'font-display text-display-lg-mobile md:text-display-lg text-gold text-balance')}
          ${i18n('heroSubtitle', 'Clear, practical advice on UAE law for individuals, families and businesses. Consultations in English, Arabic, Malayalam and Hindi, serving clients across Dubai, Sharjah, Ajman and Ras Al Khaimah.', 'p', 'font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty')}
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="#book-consultation" class="${btnPrimary}">${icon('calendar_month', 'text-title-md')}${i18n('ctaBook', 'Book Consultation')}</a>
            <a href="${wa}" target="_blank" rel="noopener noreferrer" class="${btnWa}">${icon('chat', 'text-title-md')}${i18n('ctaWhatsapp', 'WhatsApp Us')}</a>
          </div>
        </div>
        <div class="lg:col-span-5">
          <figure class="rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
            <div class="h-80 md:h-96 bg-gradient-to-br from-dark-surface-container-high to-gold-soft">
              <img src="${C.heroImage}" alt="Consultation room at Al Hulool Legal Consultancy, Dubai" width="800" height="960" fetchpriority="high" class="w-full h-full object-cover" onerror="this.remove()">
            </div>
            <figcaption class="px-5 py-4 bg-dark-surface-container-lowest border-t border-dark-outline-variant flex items-center justify-between gap-4">
              <div>
                <p class="font-label text-label-lg text-dark-on-surface">Al Twar 5, Dubai</p>
                <p class="font-body text-body-sm text-dark-on-surface-variant">Sheikha Mhara Building, Al Nahda St</p>
              </div>
              ${icon('apartment', 'text-title-lg text-gold')}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- TRUST STATS -->
    <section class="bg-dark-surface-container-lowest border-b border-dark-outline-variant" aria-label="Why clients choose us">
      <div class="${wrap} py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${stat('star', `${C.googleRating} / 5.0`, null, 'Google Client Rating', 'statGoogle', true)}
        ${stat('map', '4 Emirates', 'statEmirates', 'Dubai, Sharjah, Ajman & RAK')}
        ${stat('translate', '4 Languages', 'statLanguages', 'English, Arabic, Malayalam, Hindi')}
        ${stat('groups', 'Private & Corporate', 'statClients', 'Advisory, negotiation and disputes')}
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" class="bg-dark-surface py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap}">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            ${i18n('servicesKicker', 'Practice Areas', 'p', kicker)}
            ${i18n('servicesHeading', 'Legal services across UAE law', 'h2', h2)}
            ${i18n('servicesSub', 'We advise on civil, commercial, criminal and personal matters. Select a practice area to see how we can assist and the questions clients most often ask.', 'p', lead)}
          </div>
          <a href="#book-consultation" class="inline-flex items-center gap-2 font-label text-label-lg text-gold hover:text-gold-bright transition-colors duration-state-change">
            ${i18n('servicesReview', 'Request a case review')}${icon('arrow_forward', 'flip-rtl text-title-md')}
          </a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">${serviceCards}
        </div>
      </div>
    </section>

    <!-- HOW WE WORK -->
    <section id="how-we-work" class="bg-dark-surface-container-low py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap}">
        <div class="max-w-2xl mb-12">
          ${i18n('approachKicker', 'Our Approach', 'p', kicker)}
          ${i18n('approachHeading', 'How we work with you', 'h2', h2)}
          ${i18n('approachSub', 'Legal matters are demanding enough without unnecessary complexity. We keep every stage clear, well-documented and grounded in current UAE law.', 'p', lead)}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">${principles}
        </div>
      </div>
    </section>

    <!-- URGENT HELP -->
    <section class="bg-obsidian py-14 md:py-16 border-y border-gold">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8 flex flex-col gap-4">
          <div class="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-gold-soft border border-gold text-gold-bright">
            ${icon('priority_high', 'text-body-md text-gold')}
            ${i18n('urgentBadge', 'Urgent Legal Help', 'span', 'font-label text-label-sm uppercase')}
          </div>
          ${i18n('urgentHeading', 'Facing a police case, travel ban or returned cheque?', 'h2', 'font-headline text-headline-lg-mobile md:text-headline-lg text-gold text-balance')}
          ${i18n('urgentSub', 'Time-sensitive matters call for prompt, measured action. Contact our team on WhatsApp to establish the status of your case and the immediate steps to take.', 'p', 'font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty')}
          <div class="flex flex-wrap gap-3 pt-1">
            <a href="services/criminal-law.html" class="px-3.5 py-1.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-body-sm text-dark-on-surface hover:border-gold">Police Cases</a>
            <a href="services/criminal-law.html" class="px-3.5 py-1.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-body-sm text-dark-on-surface hover:border-gold">Travel Bans</a>
            <a href="services/debt-collection.html" class="px-3.5 py-1.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-body-sm text-dark-on-surface hover:border-gold">Returned Cheques</a>
          </div>
        </div>
        <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
          <a href="${wa}" target="_blank" rel="noopener noreferrer" class="${btnWa} py-4 w-full sm:w-auto lg:w-full">${icon('chat', 'text-title-lg')}${i18n('urgentCta', 'Urgent WhatsApp Assistance')}</a>
          <a href="${tel}" class="${btnOutline} w-full sm:w-auto lg:w-full">${icon('call', 'text-title-md')}${i18n('ctaCall', 'Call')}<span dir="ltr" class="font-mono text-mono-sm">${esc(C.phoneDisplay)}</span></a>
        </div>
      </div>
    </section>

    <!-- REVIEWS -->
    <section id="reviews" class="bg-dark-surface py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap}">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-10 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
          <div class="lg:col-span-8 flex flex-col gap-3">
            ${i18n('reviewsKicker', 'Client Feedback', 'p', 'font-label text-label-lg text-gold')}
            ${i18n('reviewsHeading', `Rated ${C.googleRating} out of 5 by our clients on Google`, 'h2', h2)}
            ${i18n('reviewsSub', 'We are grateful to the individuals and businesses who have shared their experience of working with us. Their reviews are published, unedited, on our Google Business profile.', 'p', 'font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty')}
          </div>
          <div class="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <div class="flex items-center gap-3">
              <span class="font-display text-display-lg text-gold tabular-nums" dir="ltr">${C.googleRating}</span>
              <span class="flex items-center gap-0.5 text-gold" role="img" aria-label="${C.googleRating} out of 5 stars">
                ${icon('star', 'text-title-lg icon-fill')}${icon('star', 'text-title-lg icon-fill')}${icon('star', 'text-title-lg icon-fill')}${icon('star', 'text-title-lg icon-fill')}${icon('star_half', 'text-title-lg icon-fill')}
              </span>
            </div>
            <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="${btnOutline}">${icon('reviews', 'text-title-md')}${i18n('reviewsCta', 'Read our Google reviews')}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- LEGAL UPDATES -->
    <section id="legal-updates" class="bg-dark-surface-container-low py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap}">
        <div class="max-w-2xl mb-12">
          ${i18n('updatesKicker', 'Legal Updates', 'p', kicker)}
          ${i18n('updatesHeading', 'Recent developments in UAE law', 'h2', h2)}
          ${i18n('updatesSub', 'Concise briefings on legislative changes affecting individuals and businesses. General information only; please seek advice on your specific circumstances.', 'p', lead)}
          <p class="font-mono text-mono-sm text-dark-on-surface-variant mt-4">${i18n('updatesReviewed', 'Last reviewed')}: ${esc(reviewed)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">${updateCards}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="bg-dark-surface-container-lowest py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-4">
          ${i18n('faqKicker', 'Common Questions', 'p', kicker)}
          ${i18n('faqHeading', 'Frequently asked questions', 'h2', h2)}
          ${i18n('faqSub', 'Answers to the questions clients most often ask before their first consultation.', 'p', lead)}
        </div>
        <div class="lg:col-span-8">
          ${faqList(homeFaqs, 'faq')}
        </div>
      </div>
    </section>

    <!-- BOOK -->
    <section id="book-consultation" class="bg-dark-surface py-16 md:py-20 border-b border-dark-outline-variant">
      <div class="${wrap}">
        <div class="text-center max-w-2xl mx-auto mb-12">
          ${i18n('bookKicker', 'Simple Process', 'p', kicker)}
          ${i18n('bookHeading', 'Book a consultation in 3 steps', 'h2', h2)}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-10">${steps}
        </div>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <a href="${wa}" target="_blank" rel="noopener noreferrer" class="${btnPrimary}">${icon('chat', 'text-title-md')}${i18n('bookWhatsapp', 'Book via WhatsApp')}</a>
          <a href="${mail}?subject=${encodeURIComponent('Consultation request')}" class="${btnOutline} bg-dark-surface-container-lowest">${icon('mail', 'text-title-md')}${i18n('bookEmail', 'Email Our Team')}</a>
        </div>
      </div>
    </section>

    <!-- LOCATION -->
    <section id="location" class="bg-dark-surface-container-low py-16 md:py-20">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div class="lg:col-span-5 flex flex-col gap-5 p-8 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
          <div>
            ${i18n('locKicker', 'Visit Our Office', 'p', kicker)}
            ${i18n('locHeading', 'Dubai Office', 'h2', 'font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface')}
          </div>
          ${contactRow('location_on', 'Address', `<p class="font-body text-body-md text-dark-on-surface-variant text-pretty">${esc(C.address)}</p>`)}
          ${contactRow('schedule', 'Office Hours', `<p class="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">Mon–Thu: 10:00 AM – 5:00 PM</p><p class="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">Sat: 10:00 AM – 1:00 PM</p>`)}
          ${contactRow('call', 'Phone & WhatsApp', `<a href="${tel}" class="font-mono text-mono-sm text-gold hover:underline" dir="ltr">${esc(C.phoneDisplay)}</a>`)}
          ${contactRow('mail', 'Email', `<a href="${mail}" class="font-body text-body-md text-gold hover:underline break-all">${esc(C.email)}</a>`)}
        </div>
        <div class="lg:col-span-7 rounded overflow-hidden border border-dark-outline-variant bg-dark-surface-container flex flex-col min-h-96">
          <iframe title="Map: ${esc(C.address)}" src="${mapsEmbed}" class="w-full flex-1 min-h-80 border-0 grayscale invert-[.9] contrast-[.9]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <div class="px-6 py-3 bg-dark-surface-container-lowest border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-3 text-body-sm text-dark-on-surface-variant">
            <span class="font-mono text-mono-sm" dir="ltr">${esc(C.coords)}</span>
            <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-label text-label-lg text-gold hover:text-gold-bright">
              ${icon('directions', 'text-title-md')}${i18n('mapsCta', 'Open in Google Maps')}
            </a>
          </div>
        </div>
      </div>
    </section>`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return page({
    title: 'Al Hulool Legal Consultancy LLC — Your Rights. Our Mission. | Dubai, UAE',
    description: 'Al Hulool Legal Consultancy LLC in Al Twar 5, Dubai. Speak to us in English, Arabic, Malayalam, or Hindi. Serving individuals and companies across Dubai, Sharjah, Ajman, and RAK.',
    urlPath: 'index.html',
    active: 'home',
    body,
    jsonld: [businessSchema, faqSchema],
  });
}

/* ---------- Service pages ---------- */
function servicePage(s) {
  const base = '../';
  const others = services.filter((o) => o.slug !== s.slug);
  const body = `
    <section class="bg-dark-surface border-b border-dark-outline-variant">
      <div class="${wrap} py-12 md:py-16">
        <nav aria-label="Breadcrumb" class="mb-8">
          <a href="../index.html#services" class="inline-flex items-center gap-1.5 font-label text-label-lg text-gold hover:text-gold-bright">
            ${icon('arrow_back', 'flip-rtl text-title-md')}${i18n('backServices', 'All practice areas')}
          </a>
        </nav>
        <div class="flex flex-col md:flex-row md:items-center gap-6">
          <div class="w-16 h-16 rounded-sm bg-gold-soft border border-gold text-gold flex items-center justify-center shrink-0">${icon(s.icon, 'text-headline-md')}</div>
          <div>
            ${i18n('servicesKicker', 'Practice Areas', 'p', kicker)}
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-gold text-balance">${esc(s.title)}</h1>
          </div>
        </div>
        <p class="font-body text-body-lg text-dark-on-surface-variant max-w-3xl mt-6 text-pretty">${esc(s.intro)}</p>
        <div class="flex flex-wrap items-center gap-4 pt-8">
          <a href="${wa}?text=${encodeURIComponent(`Hello, I would like a consultation about ${s.title}.`)}" target="_blank" rel="noopener noreferrer" class="${btnWa}">${icon('chat', 'text-title-md')}${i18n('ctaWhatsapp', 'WhatsApp Us')}</a>
          <a href="${tel}" class="${btnOutline}">${icon('call', 'text-title-md')}<span dir="ltr">${esc(C.phoneDisplay)}</span></a>
        </div>
      </div>
    </section>

    <section class="bg-dark-surface-container-low py-16 border-b border-dark-outline-variant">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-6">
          ${i18n('svcHowHelp', 'How we help', 'h2', h2 + ' mb-6')}
          <ul class="flex flex-col gap-4">
${s.helps.map((h) => `            <li class="flex items-start gap-3 p-4 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">${icon('check_circle', 'text-title-lg text-gold shrink-0')}<span class="font-body text-body-md text-dark-on-surface">${esc(h)}</span></li>`).join('\n')}
          </ul>
        </div>
        <div class="lg:col-span-6">
          ${i18n('svcFaq', 'Common questions', 'h2', h2 + ' mb-6')}
          ${faqList(s.faqs, 'svc-faq')}
          <p class="mt-6 font-body text-body-sm text-dark-on-surface-variant">${i18n('updatesReviewed', 'Last reviewed')}: ${esc(reviewed)}. ${i18n('disclaimer', 'The content of this website is general information and does not constitute legal advice.')}</p>
        </div>
      </div>
    </section>

    <section class="bg-obsidian py-14 border-b border-gold">
      <div class="${wrap} flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          ${i18n('svcCtaHeading', 'Discuss your matter in your language', 'h2', 'font-headline text-headline-lg-mobile md:text-headline-lg text-gold text-balance')}
          <p class="font-body text-body-md text-dark-on-surface-variant mt-2">English · <span lang="ar">العربية</span> · <span lang="ml">മലയാളം</span> · <span lang="hi">हिन्दी</span></p>
        </div>
        <a href="../index.html#book-consultation" class="${btnPrimary} shrink-0">${icon('calendar_month', 'text-title-md')}${i18n('ctaBook', 'Book Consultation')}</a>
      </div>
    </section>

    <section class="bg-dark-surface py-16">
      <div class="${wrap}">
        <h2 class="font-headline text-headline-md text-dark-on-surface mb-6">Other practice areas</h2>
        <div class="flex flex-wrap gap-3">
${others.map((o) => `          <a href="${o.slug}.html" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-body-sm text-dark-on-surface hover:border-gold hover:text-gold transition-colors duration-state-change">${icon(o.icon, 'text-title-md text-gold')}${esc(o.title)}</a>`).join('\n')}
        </div>
      </div>
    </section>`;

  return page({
    title: `${s.title} | Al Hulool Legal Consultancy, Dubai`,
    description: `${s.short} Advice in English, Arabic, Malayalam and Hindi from Al Hulool Legal Consultancy, Al Twar 5, Dubai.`,
    urlPath: `services/${s.slug}.html`,
    base,
    active: 'services',
    body,
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      description: s.intro,
      areaServed: businessSchema.areaServed,
      provider: { '@type': 'LegalService', name: C.nameEn, url: C.siteUrl },
    },
  });
}

function notFound() {
  // Root-relative links so the 404 works at any depth.
  return page({
    title: 'Page not found | Al Hulool Legal Consultancy',
    description: 'The page you were looking for could not be found.',
    urlPath: '404.html',
    base: '/',
    active: null,
    body: `
    <section class="bg-dark-surface py-24">
      <div class="${wrap} text-center flex flex-col items-center gap-6">
        <p class="font-mono text-mono-sm text-gold">404</p>
        <h1 class="font-display text-display-lg-mobile md:text-display-lg text-gold">Page not found</h1>
        <p class="font-body text-body-lg text-dark-on-surface-variant max-w-prose">The page you were looking for has moved or no longer exists.</p>
        <a href="/index.html" class="${btnPrimary}">${i18n('navHome', 'Home')}</a>
      </div>
    </section>`,
  });
}

/* ---------- Write ---------- */
function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
write('index.html', home());
services.forEach((s) => write(`services/${s.slug}.html`, servicePage(s)));
write('404.html', notFound());
fs.cpSync(path.join(__dirname, 'src/assets'), path.join(OUT, 'assets'), { recursive: true });

const urls = ['', ...services.map((s) => `services/${s.slug}.html`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${C.siteUrl}/${u}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${C.siteUrl}/sitemap.xml\n`);

execFileSync(
  path.join(__dirname, 'node_modules/.bin/tailwindcss'),
  ['-c', 'tailwind.config.js', '-i', 'src/styles.css', '-o', 'dist/assets/css/styles.css', '--minify'],
  { stdio: 'inherit', cwd: __dirname }
);

if (C.phoneDisplay.includes('ADD')) {
  console.warn('\n⚠  Phone/WhatsApp are still placeholders — set them in src/config.js.');
}
console.log(`✓ Built ${urls.length + 1} pages into dist/`);
