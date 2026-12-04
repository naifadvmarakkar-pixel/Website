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
const icon = (name, cls = '') => `<span class="material-symbols-outlined ${cls}" aria-hidden="true">${name}</span>`;
const pad = (n) => String(n).padStart(2, '0');

const tel = `tel:${C.phoneE164}`;
const wa = `https://wa.me/${C.whatsapp}`;
const mail = `mailto:${C.email}`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.mapsQuery)}`;
const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(C.mapsQuery)}&z=16&output=embed`;

const wrap = 'max-w-[1240px] mx-auto px-5 md:px-8';
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2';
const h2Light = 'font-serif text-[2.4rem] leading-[1.08] md:text-[3.4rem] text-ink text-balance';
const h2Dark = 'font-serif text-[2.4rem] leading-[1.08] md:text-[3.4rem] text-ivory text-balance';

const picture = (name, alt, cls, { eager = false, w = 2000, h = 1333, pos = '' } = {}) => (base) =>
  `<picture><source srcset="${base}assets/img/${name}.webp" type="image/webp"><img src="${base}assets/img/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" class="${cls}"${pos ? ` style="object-position:${pos}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;

const monogram = (size = 34) => `<svg width="${Math.round(size * 0.86)}" height="${size}" viewBox="0 0 36 42" fill="none" aria-hidden="true">
  <polygon points="18,2 21,5 18,8 15,5" fill="#D4AF37"/>
  <path d="M15 11H21M18 11V31M15 31H21M5 16H11M8 16V38M5 38H11M25 16H31M28 16V38M25 38H31" stroke="#D4AF37" stroke-width="2.2" stroke-linecap="square"/>
  <path d="M8 27Q18 21.5 28 27" stroke="#D4AF37" stroke-width="2.1" fill="none"/>
</svg>`;

const brand = (base) => `<a href="${base}index.html" class="flex items-center gap-3.5 ${focus}" aria-label="${esc(C.nameEn)}, home">
        ${monogram(38)}
        <span class="flex flex-col leading-none">
          <span class="font-serif text-[1.35rem] tracking-[0.04em] text-ivory">AL HULOOL</span>
          <span class="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.32em] text-gold">Legal Consultancy</span>
        </span>
      </a>`;

/* ---------- Shell ---------- */
function header(base) {
  const home = base ? `${base}index.html` : '';
  const items = [
    ['navAbout', 'The Firm', `${home}#about`],
    ['navServices', 'Practice Areas', `${home}#services`],
    ['navUpdates', 'Insights', `${home}#insights`],
    ['navContact', 'Contact', `${home}#contact`],
  ];
  const langs = ['en', 'ar', 'ml', 'hi'];
  const langLabel = { en: 'EN', ar: 'ع', ml: 'മ', hi: 'हि' };
  const langBtns = langs
    .map((l) => `<button type="button" data-lang-btn="${l}" lang="${l}" aria-pressed="${l === 'en'}" class="lang-btn px-1.5 text-[12px] font-semibold tracking-wider transition-colors${l === 'en' ? ' is-active' : ''}" aria-label="${{ en: 'English', ar: 'العربية', ml: 'മലയാളം', hi: 'हिन्दी' }[l]}">${langLabel[l]}</button>`)
    .join('<span class="text-white/25" aria-hidden="true">/</span>');
  return `<a href="#main" class="skip-link">Skip to content</a>
  <header id="site-header" class="fixed inset-x-0 top-0 z-40">
    <div class="header-row ${wrap} flex items-center justify-between gap-6 py-6 transition-all duration-300">
      ${brand(base)}
      <nav class="hidden lg:flex items-center gap-9" aria-label="Primary">
        ${items.map(([k, t, href]) => `<a href="${href}" class="text-[12.5px] font-medium uppercase tracking-[0.16em] text-white/80 hover:text-gold transition-colors">${i18n(k, t, 'span', 'link-underline pb-1')}</a>`).join('\n        ')}
      </nav>
      <div class="flex items-center gap-5">
        <div class="hidden md:flex items-center" role="group" aria-label="Language">${langBtns}</div>
        <a href="${home}#contact" class="hidden md:inline-flex btn-ghost-light !px-5 !py-2.5 !text-[11.5px]">${i18n('ctaBook', 'Book a Consultation')}</a>
        <button type="button" id="menu-toggle" aria-controls="mobile-menu" aria-expanded="false" aria-label="Menu" class="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ivory ${focus}">
          ${icon('menu', 'text-[28px]')}
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="hidden lg:hidden fixed inset-0 top-[76px] bg-ink px-6 py-10 overflow-y-auto">
      <nav class="flex flex-col" aria-label="Mobile">
        ${items.map(([k, t, href]) => `<a href="${href}" class="py-4 border-b border-white/10 font-serif text-3xl text-ivory hover:text-gold">${i18n(k, t)}</a>`).join('\n        ')}
      </nav>
      <div class="mt-8 flex items-center gap-1" role="group" aria-label="Language">${langBtns}</div>
      <div class="mt-8 flex flex-col gap-3">
        <a href="${home}#contact" class="btn-gold">${i18n('ctaBook', 'Book a Consultation')}</a>
        <a href="${tel}" class="btn-ghost-light">${icon('call', 'text-lg')}<span dir="ltr">${esc(C.phoneDisplay)}</span></a>
      </div>
    </div>
  </header>`;
}

function footer(base) {
  const home = base ? `${base}index.html` : '';
  const col = (title, key, links) => `<div>
          ${i18n(key, title, 'p', 'eyebrow text-gold mb-6')}
          <ul class="flex flex-col gap-3">${links}</ul>
        </div>`;
  const areaLinks = services
    .slice(0, 6)
    .map((s) => `<li><a href="${base}services/${s.slug}.html" class="text-sm text-mist hover:text-gold transition-colors">${esc(s.title)}</a></li>`)
    .join('');
  const areaLinks2 = services
    .slice(6)
    .map((s) => `<li><a href="${base}services/${s.slug}.html" class="text-sm text-mist hover:text-gold transition-colors">${esc(s.title)}</a></li>`)
    .join('');
  return `<footer class="bg-ink text-ivory">
    <div class="${wrap} pt-20 pb-12 grid grid-cols-1 md:grid-cols-12 gap-12">
      <div class="md:col-span-4 flex flex-col gap-6">
        ${brand(base)}
        ${i18n('footerTagline', 'Your rights. Our mission. Legal consultancy for individuals, families and businesses across Dubai, Sharjah, Ajman and Ras Al Khaimah.', 'p', 'text-sm leading-relaxed text-mist max-w-xs')}
        <p class="self-start font-serif text-lg text-ivory/80" dir="rtl" lang="ar">${C.nameAr}</p>
      </div>
      <div class="md:col-span-5 grid grid-cols-2 gap-8">
        ${col('Practice Areas', 'footerPages', areaLinks)}
        <div class="pt-[2.6rem]"><ul class="flex flex-col gap-3">${areaLinks2}</ul></div>
      </div>
      <div class="md:col-span-3">
        ${col('Contact', 'footerContact', `
            <li class="text-sm text-mist leading-relaxed">${esc(C.address)}</li>
            <li><a href="${tel}" class="text-sm text-ivory hover:text-gold" dir="ltr">${esc(C.phoneDisplay)}</a></li>
            <li><a href="${mail}" class="text-sm text-ivory hover:text-gold break-all">${esc(C.email)}</a></li>
            <li class="text-sm text-mist">Mon–Thu 10:00–17:00 · Sat 10:00–13:00</li>
            <li class="text-sm text-mist">English · <span lang="ar">العربية</span> · <span lang="ml">മലയാളം</span> · <span lang="hi">हिन्दी</span></li>`)}
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="${wrap} py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-mist">
        <p>© <span id="year">${new Date().getFullYear()}</span> ${esc(C.nameEn)}. All rights reserved.</p>
        ${i18n('disclaimer', 'The content of this website is general information and does not constitute legal advice.', 'p', 'max-w-xl md:text-end')}
      </div>
    </div>
  </footer>

  <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" class="fixed bottom-6 end-6 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1F7A47] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,.5)] hover:bg-[#23894F] hover:scale-105 transition ${focus}">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.42 1.3-1.95 1.35-.5.05-1.13.24-3.63-.76-3.05-1.2-5-4.32-5.15-4.52-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.24.6.83 2.08.9 2.23.08.15.12.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z"/></svg>
  </a>`;
}

function page({ title, description, urlPath, base = '', body, jsonld, image = 'justice' }) {
  const canonical = `${C.siteUrl}/${urlPath}`.replace(/\/index\.html$/, '/');
  return `<!DOCTYPE html>
<html lang="en" dir="ltr" class="no-js">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#0E0F12">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${C.siteUrl}/assets/img/${image}.jpg">
  <link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600&family=Noto+Sans+Arabic:wght@400;500;600&family=Noto+Sans+Malayalam:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL@24,300..400,0..1&display=block" rel="stylesheet">
  <link rel="preload" as="image" href="${base}assets/img/justice.webp" type="image/webp">
  <link rel="stylesheet" href="${base}assets/css/styles.css">
  <script>document.documentElement.classList.remove('no-js')</script>
  ${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body>
  ${header(base)}
  <main id="main">
${body}
  </main>
  ${footer(base)}
  <script src="${base}assets/js/main.js" defer></script>
</body>
</html>
`;
}

/* ---------- Shared pieces ---------- */
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: C.nameEn,
  alternateName: C.nameAr,
  url: C.siteUrl,
  image: `${C.siteUrl}/assets/img/justice.jpg`,
  description: 'UAE legal consultancy serving individuals and companies in English, Arabic, Malayalam, and Hindi.',
  email: C.email,
  ...(C.phoneE164 !== '+971000000000' ? { telephone: C.phoneE164 } : {}),
  address: { '@type': 'PostalAddress', streetAddress: 'Sheikha Mhara Building, Al Nahda St, Al Twar 5', addressLocality: 'Dubai', addressCountry: 'AE' },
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

function faqList(items, group, dark = false) {
  const line = dark ? 'border-white/15' : 'border-ink/15';
  const q = dark ? 'text-ivory' : 'text-ink';
  const a = dark ? 'text-mist' : 'text-muted';
  return `<div class="border-t ${line}">
${items
  .map(
    ([qq, aa], i) => `          <details name="${group}" class="group border-b ${line}"${i === 0 ? ' open' : ''}>
            <summary class="flex items-start justify-between gap-6 py-6 cursor-pointer list-none ${focus}">
              <span class="font-serif text-[1.35rem] leading-snug ${q}">${esc(qq)}</span>
              <span class="mt-1 shrink-0 w-7 h-7 rounded-full border border-gold-ink/40 flex items-center justify-center text-gold-ink transition-transform duration-300 group-open:rotate-45">${icon('add', 'text-lg')}</span>
            </summary>
            <p class="pb-7 pe-12 text-[15px] leading-relaxed ${a}">${esc(aa)}</p>
          </details>`
  )
  .join('\n')}
        </div>`;
}

const steps = [
  ['Tell us about your matter', `Contact us by WhatsApp, telephone or email at ${C.email}, indicating your preferred language and a brief outline of the issue.`],
  ['Schedule your consultation', 'Meet us at our office in Al Twar 5 or consult remotely by telephone or video, Monday to Thursday or on Saturday.'],
  ['Receive a clear plan of action', 'We set out your legal position, your options and the recommended next steps, with a transparent view of timelines and costs.'],
];

/* ---------- Home ---------- */
function home() {
  const base = '';
  const hero = `
    <section id="top" class="relative min-h-[100svh] flex flex-col bg-ink text-ivory overflow-hidden">
      <div class="absolute inset-0">
        ${picture('justice', 'Bronze statue of Lady Justice, blindfolded, holding the scales of justice', 'w-full h-full object-cover', { eager: true, pos: '72% 30%' })(base)}
        <div class="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-ink via-ink/85 to-ink/55 md:to-ink/10"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60"></div>
      </div>
      <div class="relative flex-1 flex items-center">
        <div class="${wrap} w-full pt-36 pb-16">
          <div class="max-w-2xl">
            ${i18n('heroBadge', 'Legal Consultancy · Dubai, United Arab Emirates', 'p', 'eyebrow text-gold')}
            ${i18n('heroTagline', 'Your rights. Our mission.', 'h1', 'mt-8 font-serif text-[3.4rem] leading-[1.02] sm:text-[4.6rem] lg:text-[6rem] text-ivory text-balance')}
            ${i18n('heroSubtitle', 'Clear, practical advice on UAE law for individuals, families and businesses. Consultations in English, Arabic, Malayalam and Hindi, serving clients across Dubai, Sharjah, Ajman and Ras Al Khaimah.', 'p', 'mt-8 max-w-xl text-[17px] leading-relaxed text-ivory/75 text-pretty')}
            <div class="mt-11 flex flex-wrap items-center gap-4">
              <a href="#contact" class="btn-gold">${i18n('ctaBook', 'Book a Consultation')}${icon('arrow_forward', 'flip-rtl text-lg')}</a>
              <a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn-ghost-light">${i18n('ctaWhatsapp', 'WhatsApp Us')}</a>
            </div>
          </div>
        </div>
      </div>
      <div class="relative border-t border-white/10 bg-ink/40 backdrop-blur-sm">
        <div class="${wrap} grid grid-cols-2 lg:grid-cols-4">
          ${[
            [`${C.googleRating}/5`, null, 'Google Client Rating', 'statGoogle'],
            ['4', null, 'Emirates Served', 'statEmirates'],
            ['4', null, 'Languages Spoken', 'statLanguages'],
            ['12', null, 'Practice Areas', 'servicesKicker'],
          ]
            .map(
              ([v, , l, k], i) => `<div class="py-7 ${i % 2 ? 'ps-6 lg:ps-8' : 'pe-6'} ${i > 0 ? 'lg:ps-8 lg:border-s' : ''} ${i % 2 ? 'border-s' : ''} border-white/10">
            <p class="font-serif text-4xl text-gold tabular-nums" dir="ltr">${v}</p>
            ${i18n(k, l, 'p', 'mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/60')}
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;

  const principles = [
    ['Advice in your language', 'Consultations in English, Arabic, Malayalam and Hindi, so that every detail of your matter is understood.'],
    ['Candid assessment', 'Your options, likely timelines, costs and risks, set out plainly before you decide how to proceed.'],
    ['Resolution-focused', 'Where a negotiated outcome serves you better, we pursue it firmly. Where proceedings are necessary, we prepare thoroughly.'],
    ['Strict confidentiality', 'Every consultation, document and communication is handled in the strictest confidence.'],
  ];

  const about = `
    <section id="about" class="bg-ivory py-24 md:py-36">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
        <div class="lg:col-span-5 reveal">
          <div class="relative">
            <div class="absolute -top-5 -start-5 w-full h-full border border-gold/60 hidden md:block" aria-hidden="true"></div>
            ${picture('library', 'Historic law library with leather-bound volumes and marble busts', 'relative w-full aspect-[4/5] object-cover', { w: 1400, h: 933, pos: '50% 50%' })(base)}
            <div class="absolute -bottom-8 end-0 md:-end-8 bg-ink text-ivory px-8 py-7 max-w-[260px]">
              <p class="font-serif text-5xl text-gold">4</p>
              <p class="mt-2 text-[13px] leading-snug text-ivory/80">Languages of consultation: English, Arabic, Malayalam and Hindi</p>
            </div>
          </div>
        </div>
        <div class="lg:col-span-7 reveal">
          ${i18n('approachKicker', 'The Firm', 'p', 'eyebrow text-gold-ink')}
          ${i18n('aboutHeading', 'Counsel built on clarity, discretion and trust.', 'h2', `mt-6 ${h2Light}`)}
          ${i18n('aboutBody', 'Al Hulool Legal Consultancy advises individuals, families and businesses on matters across UAE law, from employment and property disputes to corporate structuring and family affairs. Based in Al Twar 5, Dubai, we serve clients throughout Dubai, Sharjah, Ajman and Ras Al Khaimah.', 'p', 'mt-7 text-[17px] leading-relaxed text-muted text-pretty max-w-2xl')}
          ${i18n('approachSub', 'Legal matters are demanding enough without unnecessary complexity. We keep every stage clear, well-documented and grounded in current UAE law.', 'p', 'mt-4 text-[17px] leading-relaxed text-muted text-pretty max-w-2xl')}
          <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9">
            ${principles
              .map(
                ([t, d], i) => `<div class="border-t border-ink/15 pt-6">
              <p class="font-serif text-xl text-gold-ink italic">${pad(i + 1)}</p>
              <h3 class="mt-2 font-serif text-[1.6rem] leading-tight text-ink">${t}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-muted">${d}</p>
            </div>`
              )
              .join('\n            ')}
          </div>
        </div>
      </div>
    </section>`;

  const practice = `
    <section id="services" class="bg-ink text-ivory py-24 md:py-36">
      <div class="${wrap}">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal">
          <div class="lg:col-span-7">
            ${i18n('servicesKicker', 'Practice Areas', 'p', 'eyebrow text-gold')}
            ${i18n('servicesHeading', 'Legal services across UAE law', 'h2', `mt-6 ${h2Dark}`)}
          </div>
          ${i18n('servicesSub', 'We advise on civil, commercial, criminal and personal matters. Select a practice area to see how we can assist and the questions clients most often ask.', 'p', 'lg:col-span-5 text-[16px] leading-relaxed text-mist text-pretty')}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/10">
          ${services
            .map(
              (s, i) => `<a href="services/${s.slug}.html" class="group relative flex flex-col gap-5 p-8 md:p-10 border-b border-e border-white/10 hover:bg-ink-3 transition-colors duration-500 ${focus}">
            <div class="flex items-center justify-between">
              <span class="font-serif italic text-lg text-gold/80">${pad(i + 1)}</span>
              ${icon(s.icon, 'text-[26px] text-gold/70 group-hover:text-gold transition-colors')}
            </div>
            <h3 class="font-serif text-[1.85rem] leading-tight text-ivory">${esc(s.title)}</h3>
            <p class="text-[14.5px] leading-relaxed text-mist text-pretty">${esc(s.short)}</p>
            <span class="mt-auto inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold">${i18n('learnMore', 'Learn more', 'span', 'link-underline pb-0.5')}${icon('arrow_forward', 'flip-rtl text-base transition-transform group-hover:translate-x-1')}</span>
            <span class="absolute inset-x-0 top-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" aria-hidden="true"></span>
          </a>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;

  const urgent = `
    <section class="relative bg-ink text-ivory overflow-hidden">
      <div class="absolute inset-0">
        ${picture('columns', 'Classical columns of a courthouse', 'w-full h-full object-cover opacity-40', { w: 1600, h: 1067, pos: '50% 40%' })(base)}
        <div class="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-ink via-ink/90 to-ink/60"></div>
      </div>
      <div class="relative ${wrap} py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-8 reveal">
          ${i18n('urgentBadge', 'Urgent Legal Assistance', 'p', 'eyebrow text-gold')}
          ${i18n('urgentHeading', 'Facing a police case, travel ban or returned cheque?', 'h2', `mt-6 ${h2Dark}`)}
          ${i18n('urgentSub', 'Time-sensitive matters call for prompt, measured action. Contact our team on WhatsApp to establish the status of your case and the immediate steps to take.', 'p', 'mt-6 max-w-2xl text-[17px] leading-relaxed text-ivory/75 text-pretty')}
        </div>
        <div class="lg:col-span-4 flex flex-col gap-4 reveal">
          <a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn-gold w-full">${i18n('urgentCta', 'Urgent WhatsApp Assistance')}</a>
          <a href="${tel}" class="btn-ghost-light w-full">${icon('call', 'text-lg')}<span dir="ltr">${esc(C.phoneDisplay)}</span></a>
        </div>
      </div>
    </section>`;

  const insights = `
    <section id="insights" class="bg-ivory py-24 md:py-36">
      <div class="${wrap}">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 reveal">
          <div class="max-w-2xl">
            ${i18n('updatesKicker', 'Insights', 'p', 'eyebrow text-gold-ink')}
            ${i18n('updatesHeading', 'Recent developments in UAE law', 'h2', `mt-6 ${h2Light}`)}
            ${i18n('updatesSub', 'Concise briefings on legislative changes affecting individuals and businesses. General information only; please seek advice on your specific circumstances.', 'p', 'mt-6 text-[16px] leading-relaxed text-muted text-pretty')}
          </div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">${i18n('updatesReviewed', 'Last reviewed')}: ${esc(reviewed)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          ${updates
            .map(
              (u) => `<article class="group flex flex-col reveal">
            <div class="h-px bg-ink/20 relative"><span class="absolute start-0 top-0 h-px w-12 bg-gold-ink group-hover:w-full transition-all duration-700"></span></div>
            <div class="mt-6 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
              <span class="text-gold-ink">${esc(u.tag)}</span>
              <span class="text-muted">${esc(u.when)}</span>
            </div>
            <h3 class="mt-5 font-serif text-[1.75rem] leading-[1.15] text-ink text-balance">${esc(u.title)}</h3>
            <p class="mt-4 text-[15px] leading-relaxed text-muted text-pretty">${esc(u.summary)}</p>
            <ul class="mt-5 flex flex-col gap-2.5">
${u.points.map((pt) => `              <li class="flex gap-3 text-[14px] leading-snug text-ink/85"><span class="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold-ink"></span><span>${esc(pt)}</span></li>`).join('\n')}
            </ul>
            <a href="${wa}?text=${encodeURIComponent(`Hello, I would like advice on: ${u.title}`)}" target="_blank" rel="noopener noreferrer" class="mt-7 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-ink hover:text-gold-ink">
              <span class="link-underline pb-0.5">Discuss with us</span>${icon('arrow_forward', 'flip-rtl text-base')}
            </a>
          </article>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;

  const reviews = `
    <section id="reviews" class="bg-ivory-2 py-20 md:py-28">
      <div class="${wrap} max-w-4xl text-center reveal">
        <div class="flex items-center justify-center gap-1 text-gold" role="img" aria-label="${C.googleRating} out of 5 stars">
          ${icon('star', 'icon-fill text-2xl').repeat(4)}${icon('star_half', 'icon-fill text-2xl')}
        </div>
        ${i18n('reviewsHeading', `Rated ${C.googleRating} out of 5 by our clients on Google`, 'h2', 'mt-8 font-serif text-[2.2rem] md:text-[3rem] leading-[1.12] text-ink text-balance')}
        ${i18n('reviewsSub', 'We are grateful to the individuals and businesses who have shared their experience of working with us. Their reviews are published, unedited, on our Google Business profile.', 'p', 'mt-6 mx-auto max-w-2xl text-[16px] leading-relaxed text-muted text-pretty')}
        <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="mt-10 btn-ghost-dark">${i18n('reviewsCta', 'Read our Google reviews')}${icon('arrow_outward', 'flip-rtl text-lg')}</a>
      </div>
    </section>`;

  const faq = `
    <section id="faq" class="bg-ivory py-24 md:py-36">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-4 reveal">
          ${i18n('faqKicker', 'Common Questions', 'p', 'eyebrow text-gold-ink')}
          ${i18n('faqHeading', 'Frequently asked questions', 'h2', `mt-6 ${h2Light}`)}
          ${i18n('faqSub', 'Answers to the questions clients most often ask before their first consultation.', 'p', 'mt-6 text-[16px] leading-relaxed text-muted')}
        </div>
        <div class="lg:col-span-8 reveal">
          ${faqList(homeFaqs, 'faq')}
        </div>
      </div>
    </section>`;

  const contactRow = (label, content) => `<div class="py-6 border-b border-white/10 grid grid-cols-3 gap-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold pt-1">${label}</p>
              <div class="col-span-2 text-[15px] leading-relaxed text-ivory/85">${content}</div>
            </div>`;

  const contact = `
    <section id="contact" class="bg-ink text-ivory pt-24 md:pt-36">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div class="lg:col-span-6 reveal">
          ${i18n('bookKicker', 'Consultations', 'p', 'eyebrow text-gold')}
          ${i18n('bookHeading', 'Book a consultation in three steps', 'h2', `mt-6 ${h2Dark}`)}
          <ol class="mt-12 flex flex-col">
            ${steps
              .map(
                ([t, d], i) => `<li class="flex gap-7 py-7 border-t border-white/10">
              <span class="font-serif italic text-3xl text-gold leading-none">${pad(i + 1)}</span>
              <div><h3 class="font-serif text-[1.6rem] leading-tight text-ivory">${t}</h3><p class="mt-2 text-[15px] leading-relaxed text-mist">${esc(d)}</p></div>
            </li>`
              )
              .join('\n            ')}
          </ol>
          <div class="mt-10 flex flex-wrap gap-4">
            <a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn-gold">${i18n('bookWhatsapp', 'Book via WhatsApp')}</a>
            <a href="${mail}?subject=${encodeURIComponent('Consultation request')}" class="btn-ghost-light">${i18n('bookEmail', 'Email Our Team')}</a>
          </div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8 reveal">
          ${i18n('locKicker', 'Visit Our Office', 'p', 'eyebrow text-gold')}
          ${i18n('locHeading', 'Dubai Office', 'h2', 'mt-6 font-serif text-[2.4rem] leading-tight text-ivory')}
          <div class="mt-8 border-t border-white/10">
            ${contactRow('Address', esc(C.address))}
            ${contactRow('Hours', '<span class="block">Monday – Thursday · 10:00 – 17:00</span><span class="block">Saturday · 10:00 – 13:00</span>')}
            ${contactRow('Telephone', `<a href="${tel}" class="hover:text-gold" dir="ltr">${esc(C.phoneDisplay)}</a>`)}
            ${contactRow('Email', `<a href="${mail}" class="hover:text-gold break-all">${esc(C.email)}</a>`)}
          </div>
          <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="mt-8 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold hover:text-gold-bright">${i18n('mapsCta', 'Get directions', 'span', 'link-underline pb-0.5')}${icon('arrow_outward', 'flip-rtl text-base')}</a>
        </div>
      </div>
      <div class="mt-24 h-[420px] border-t border-white/10">
        <iframe title="Map: ${esc(C.address)}" src="${mapsEmbed}" class="w-full h-full border-0 grayscale invert-[.92] contrast-[.85]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </section>`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return page({
    title: 'Al Hulool Legal Consultancy LLC | Legal Consultants in Dubai, UAE',
    description: 'Al Hulool Legal Consultancy LLC, Al Twar 5, Dubai. Advice on UAE law in English, Arabic, Malayalam and Hindi for individuals and businesses across Dubai, Sharjah, Ajman and RAK.',
    urlPath: 'index.html',
    body: hero + about + practice + urgent + insights + reviews + faq + contact,
    jsonld: [businessSchema, faqSchema],
  });
}

/* ---------- Service pages ---------- */
function servicePage(s, idx) {
  const base = '../';
  const others = services.filter((o) => o.slug !== s.slug);
  const body = `
    <section class="relative bg-ink text-ivory overflow-hidden">
      <div class="absolute inset-0">
        ${picture('justice', '', 'w-full h-full object-cover opacity-60', { pos: '78% 30%' })(base)}
        <div class="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-ink via-ink/92 to-ink/60 md:to-ink/40"></div>
      </div>
      <div class="relative ${wrap} pt-40 pb-24 md:pt-48 md:pb-32">
        <nav aria-label="Breadcrumb" class="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/60">
          <a href="../index.html" class="hover:text-gold">${i18n('navHome', 'Home')}</a>
          <span class="mx-2 text-gold">/</span>
          <a href="../index.html#services" class="hover:text-gold">${i18n('servicesKicker', 'Practice Areas')}</a>
        </nav>
        <p class="mt-10 font-serif italic text-2xl text-gold">${pad(idx + 1)}</p>
        <h1 class="mt-3 font-serif text-[3rem] leading-[1.04] md:text-[5rem] text-ivory max-w-3xl text-balance">${esc(s.title)}</h1>
        <p class="mt-8 max-w-2xl text-[17px] leading-relaxed text-ivory/75 text-pretty">${esc(s.short)}</p>
        <div class="mt-10 flex flex-wrap gap-4">
          <a href="${wa}?text=${encodeURIComponent(`Hello, I would like a consultation about ${s.title}.`)}" target="_blank" rel="noopener noreferrer" class="btn-gold">${i18n('ctaBook', 'Book a Consultation')}</a>
          <a href="${tel}" class="btn-ghost-light">${icon('call', 'text-lg')}<span dir="ltr">${esc(C.phoneDisplay)}</span></a>
        </div>
      </div>
    </section>

    <section class="bg-ivory py-24 md:py-32">
      <div class="${wrap} grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div class="lg:col-span-8">
          <p class="font-serif text-[1.6rem] md:text-[1.9rem] leading-[1.4] text-ink text-pretty">${esc(s.intro)}</p>

          ${i18n('svcHowHelp', 'How we assist', 'h2', 'mt-20 font-serif text-[2.4rem] leading-tight text-ink')}
          <ol class="mt-8 border-t border-ink/15">
${s.helps.map((h, i) => `            <li class="flex gap-6 py-6 border-b border-ink/15"><span class="font-serif italic text-xl text-gold-ink">${pad(i + 1)}</span><span class="text-[16px] leading-relaxed text-ink/90">${esc(h)}</span></li>`).join('\n')}
          </ol>

          ${i18n('svcFaq', 'Common questions', 'h2', 'mt-20 mb-8 font-serif text-[2.4rem] leading-tight text-ink')}
          ${faqList(s.faqs, 'svc-faq')}
          <p class="mt-8 text-[13px] text-muted">${i18n('updatesReviewed', 'Last reviewed')}: ${esc(reviewed)}. ${i18n('disclaimer', 'The content of this website is general information and does not constitute legal advice.')}</p>
        </div>
        <aside class="lg:col-span-4">
          <div class="lg:sticky lg:top-28 bg-ink text-ivory p-9">
            ${i18n('svcCtaHeading', 'Discuss your matter in your language', 'p', 'font-serif text-[1.9rem] leading-tight')}
            <p class="mt-4 text-[14px] leading-relaxed text-mist">English · <span lang="ar">العربية</span> · <span lang="ml">മലയാളം</span> · <span lang="hi">हिन्दी</span></p>
            <div class="mt-8 flex flex-col gap-3">
              <a href="${wa}?text=${encodeURIComponent(`Hello, I would like a consultation about ${s.title}.`)}" target="_blank" rel="noopener noreferrer" class="btn-gold w-full">${i18n('ctaWhatsapp', 'WhatsApp Us')}</a>
              <a href="${tel}" class="btn-ghost-light w-full"><span dir="ltr">${esc(C.phoneDisplay)}</span></a>
              <a href="${mail}?subject=${encodeURIComponent(s.title + ' enquiry')}" class="btn-ghost-light w-full">${i18n('bookEmail', 'Email Our Team')}</a>
            </div>
            <p class="mt-8 pt-6 border-t border-white/10 text-[13px] leading-relaxed text-mist">${esc(C.address)}<br>Mon–Thu 10:00–17:00 · Sat 10:00–13:00</p>
          </div>
        </aside>
      </div>
    </section>

    <section class="bg-ivory-2 py-20 md:py-28">
      <div class="${wrap}">
        ${i18n('backServices', 'Other practice areas', 'p', 'eyebrow text-gold-ink')}
        <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
${others.map((o) => `          <a href="${o.slug}.html" class="group flex items-center justify-between py-5 border-b border-ink/15 ${focus}"><span class="font-serif text-[1.45rem] text-ink group-hover:text-gold-ink transition-colors">${esc(o.title)}</span>${icon('arrow_forward', 'flip-rtl text-lg text-gold-ink transition-transform group-hover:translate-x-1')}</a>`).join('\n')}
        </div>
      </div>
    </section>`;

  return page({
    title: `${s.title} | Al Hulool Legal Consultancy, Dubai`,
    description: `${s.short} Advice in English, Arabic, Malayalam and Hindi from Al Hulool Legal Consultancy, Al Twar 5, Dubai.`,
    urlPath: `services/${s.slug}.html`,
    base,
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
  return page({
    title: 'Page not found | Al Hulool Legal Consultancy',
    description: 'The page you were looking for could not be found.',
    urlPath: '404.html',
    base: '/',
    body: `
    <section class="relative min-h-[80svh] flex items-center bg-ink text-ivory overflow-hidden">
      <div class="absolute inset-0">${picture('justice', '', 'w-full h-full object-cover opacity-40', { pos: '75% 30%' })('/')}<div class="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40"></div></div>
      <div class="relative ${wrap} w-full pt-32">
        <p class="eyebrow text-gold">404</p>
        <h1 class="mt-6 font-serif text-[3.5rem] md:text-[5rem] leading-none">Page not found</h1>
        <p class="mt-6 max-w-lg text-[17px] text-ivory/75">The page you were looking for has moved or no longer exists.</p>
        <a href="/index.html" class="mt-10 btn-gold">${i18n('navHome', 'Return home')}</a>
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
services.forEach((s, i) => write(`services/${s.slug}.html`, servicePage(s, i)));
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
