// Original page script, run once on the client after mount.
/* eslint-disable */
export function initSite(config) {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CFG = Object.assign({
  siteUrl: 'https://netranext.com',
  links: {},
  demoForm: { endpoint: '', minSubmitSeconds: 2, maxMessageLength: 2000 },
  analytics: {}
}, config || {});

/* analytics: events are pushed to GA4/GTM only when configured in config.js */
function track(name, params = {}) {
  const a = CFG.analytics || {};
  if (a.ga4MeasurementId && typeof gtag === 'function') gtag('event', name, params);
  if (a.gtmContainerId && Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event: name }, params));
}
/* load GA4 / GTM only when IDs are configured in config.js (no fake IDs) */
(function initAnalytics(){
  const a = CFG.analytics || {};
  if (a.gtmContainerId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(a.gtmContainerId);
    document.head.appendChild(s);
  }
  if (a.ga4MeasurementId) {
    window.dataLayer = window.dataLayer || []; function gtag(){ dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag; window.gtag('js', new Date());
    window.gtag('config', a.ga4MeasurementId, { anonymize_ip: true });
    const s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(a.ga4MeasurementId);
    document.head.appendChild(s);
  }
})();
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
$('#yr').textContent = new Date().getFullYear();

/* nav: scrolled state, progress bar, mobile menu */
const nav = $('#nav'), prog = $('.progress');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 20);
  prog.style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + '%';
  stepsProgress();
}, {passive:true});
$('.burger').onclick = e => { const o = nav.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
$$('.nav a').forEach(a => a.onclick = () => nav.classList.remove('open'));

/* conversion CTA tracking */
$$('a[href="#demo"]').forEach(el => el.addEventListener('click', () => track('demo_cta_clicked', { location: 'navbar' })));
$$('.hero a[href="#demo"], .cta a[href="#demo"]').forEach(el => el.addEventListener('click', () => track('demo_cta_clicked', { location: 'page' })));
$$('a[href="' + (CFG.links.register || '') + '"]').forEach(el => el.addEventListener('click', () => track('register_organization_clicked')));
$$('a[href="' + (CFG.links.login || '') + '"]').forEach(el => el.addEventListener('click', () => track('login_clicked')));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15});
$$('.reveal').forEach(el => io.observe(el));

/* run fn once when el scrolls into view */
const onView = (el, fn, t=.4) => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fn(); o.disconnect(); } }, {threshold:t}); o.observe(el); };

/* hero rotating word */
const words = ['clearly.', 'verified.', 'on time.', 'on the map.'];
let wi = 0;
if (!reduce) setInterval(() => {
  const r = $('#rot'); r.animate([{opacity:1, transform:'none'}, {opacity:0, transform:'translateY(-12px)'}], {duration:250}).onfinish = () => {
    r.textContent = words[wi = (wi + 1) % words.length];
    r.animate([{opacity:0, transform:'translateY(12px)'}, {opacity:1, transform:'none'}], {duration:300});
  };
}, 2600);

/* hero phone: scan → verified loop + tilt */
const h = new Date().getHours();
$('#clock').textContent = (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', Ravi';
function scanLoop() {
  const s = $('#scan'), v = $('#verified'), g = $('#geo');
  s.classList.remove('ok'); v.classList.remove('ok'); v.textContent = 'Scanning face…'; g.textContent = 'Checking…';
  setTimeout(() => g.textContent = 'Inside ✓', 1400);
  setTimeout(() => { s.classList.add('ok'); v.classList.add('ok'); v.textContent = '✓ Checked in · ' + new Date().toTimeString().slice(0,5); }, 2600);
  setTimeout(scanLoop, 6500);
}
scanLoop();
const phone = $('#phone');
if (!reduce && matchMedia('(pointer:fine)').matches) {
  $('.hero').addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    phone.style.transform = `rotateY(${-12 + x * 16}deg) rotateX(${4 - y * 10}deg)`;
  });
}

/* before/after toggle */
const knob = $('.toggle .knob'), tbtns = $$('.toggle button');
function setMode(btn) {
  tbtns.forEach(b => b.setAttribute('aria-pressed', b === btn));
  knob.style.width = btn.offsetWidth + 'px';
  knob.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  $('#ba').classList.toggle('solved', btn.dataset.mode === 'after');
}
tbtns.forEach(b => b.onclick = () => setMode(b));
if (document.readyState === 'complete') setMode(tbtns[0]); else addEventListener('load', () => setMode(tbtns[0]));
onView($('#ba'), () => setTimeout(() => setMode(tbtns[1]), 1400), .5);

/* group attendance: draw 6 workers, then detect one by one */
const people = [[45,'Arjun'],[107,'Meena'],[169,'Salim'],[231,'Kiran'],[293,'Lakshmi'],[355,'Joseph']];
const helmet = ['#ff9500','#ffd23f','#ff9500','#ffffff','#ffd23f','#ff9500'];
const skin = ['#d9a07f','#b87a58','#e4b595','#8d5a3b','#c98e68','#a86f4c'];
const shirt = ['#2f4a6d','#7a3b2e','#3d5a3a','#4b3b6b','#6d4a2f','#2f5d6d'];
/* site backdrop: sky, sun, skyline with crane, ground */
$('.photo svg').insertAdjacentHTML('afterbegin', `
  <defs>
    <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa3cf"/><stop offset="1" stop-color="#dcebf5"/></linearGradient>
    <linearGradient id="gGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2b189"/><stop offset="1" stop-color="#b48f66"/></linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#gSky)"/>
  <circle cx="338" cy="52" r="22" fill="#fff6d6" opacity=".9"/>
  <g fill="#fff" opacity=".75"><ellipse cx="80" cy="46" rx="34" ry="9"/><ellipse cx="104" cy="40" rx="22" ry="8"/><ellipse cx="236" cy="70" rx="30" ry="8"/></g>
  <g fill="#aebfd0"><rect x="20" y="108" width="46" height="90"/><rect x="72" y="86" width="38" height="112"/><rect x="118" y="120" width="52" height="78"/><rect x="262" y="96" width="44" height="102"/><rect x="312" y="118" width="60" height="80"/></g>
  <g fill="#c4d2df" opacity=".9"><rect x="28" y="118" width="8" height="8"/><rect x="44" y="118" width="8" height="8"/><rect x="28" y="136" width="8" height="8"/><rect x="44" y="136" width="8" height="8"/><rect x="80" y="98" width="8" height="8"/><rect x="94" y="98" width="8" height="8"/><rect x="80" y="116" width="8" height="8"/><rect x="94" y="116" width="8" height="8"/><rect x="270" y="108" width="8" height="8"/><rect x="286" y="108" width="8" height="8"/><rect x="270" y="126" width="8" height="8"/><rect x="286" y="126" width="8" height="8"/></g>
  <g stroke="#e08a00" stroke-width="3" fill="none" stroke-linecap="round"><path d="M214 198V70M214 70h-70M214 70h60M214 82l-62-12M214 82l52-12"/><path d="M148 70v22" stroke-width="1.5" stroke="#8a8f99"/></g>
  <rect x="140" y="92" width="16" height="10" rx="2" fill="#e08a00"/>
  <rect y="190" width="400" height="110" fill="url(#gGround)"/>
  <path d="M0 196h400" stroke="#a98456" stroke-width="2" opacity=".5"/>
`);
$('#w').outerHTML = people.map(([x], i) => {
  const y = i % 2 ? 128 : 142, s = skin[i];
  const sh = y + 24;                 /* shoulder line */
  return `<g>
    <ellipse cx="${x}" cy="300" rx="44" ry="7" fill="#000" opacity=".12"/>
    <path d="M${x-37} 300 V${sh+20} Q${x-37} ${sh+2} ${x-18} ${sh} H${x+18} Q${x+37} ${sh+2} ${x+37} ${sh+20} V300z" fill="${shirt[i]}"/>
    <path d="M${x-25} 300 V${sh+4} H${x-8} L${x} ${sh+16} L${x+8} ${sh+4} H${x+25} V300z" fill="#ff8a1f"/>
    <path d="M${x-25} ${sh+34} H${x+25} M${x-25} ${sh+52} H${x+25}" stroke="#eef3c6" stroke-width="5" opacity=".95"/>
    <rect x="${x-6}" y="${y+13}" width="12" height="14" rx="4" fill="${s}"/>
    <rect x="${x-6}" y="${y+13}" width="12" height="6" fill="#000" opacity=".12"/>
    <circle cx="${x-18}" cy="${y+2}" r="4" fill="${s}"/><circle cx="${x+18}" cy="${y+2}" r="4" fill="${s}"/>
    <ellipse cx="${x}" cy="${y}" rx="18" ry="21" fill="${s}"/>
    <circle cx="${x-7}" cy="${y-1}" r="2" fill="#2a1a14"/><circle cx="${x+7}" cy="${y-1}" r="2" fill="#2a1a14"/>
    <path d="M${x-10} ${y-6} q3 -2 6 0M${x+4} ${y-6} q3 -2 6 0" stroke="#2a1a14" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M${x-6} ${y+9} q6 5 12 0" stroke="#7a3a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M${x-23} ${y-6} a23 22 0 0 1 46 0z" fill="${helmet[i]}"/>
    <path d="M${x-23} ${y-6} a23 22 0 0 1 8 -16" stroke="#fff" stroke-width="2.5" fill="none" opacity=".35" stroke-linecap="round"/>
    <rect x="${x-4}" y="${y-28}" width="8" height="22" rx="3" fill="#000" opacity=".1"/>
    <rect x="${x-27}" y="${y-7}" width="54" height="5" rx="2.5" fill="${helmet[i]}"/>
    <rect x="${x-27}" y="${y-3}" width="54" height="2" rx="1" fill="#000" opacity=".15"/>
    <rect class="box" data-i="${i}" x="${x-28}" y="${y-30}" width="56" height="58" rx="6"/>
    <g class="tag" data-i="${i}"><rect x="${x-30}" y="${y-52}" width="60" height="18" rx="5" fill="#14a06f"/><text x="${x}" y="${y-39}" font-size="10" fill="#fff" text-anchor="middle" font-family="Inter" font-weight="600">${people[i][1]}</text></g></g>`;
}).join('');
$('#roster').innerHTML = people.map(([, n]) => `<div>${n}<span>✓</span></div>`).join('');
onView($('#groupCard'), () => {
  const boxes = $$('.box'), tags = $$('.tag'), rows = $$('#roster div'), badge = $('#gcount');
  boxes.forEach((b, i) => setTimeout(() => b.classList.add('on'), reduce ? 0 : 300 + i * 350));
  boxes.forEach((b, i) => setTimeout(() => {
    b.classList.add('ok'); tags[i].classList.add('on'); rows[i].classList.add('on');
    badge.textContent = `${i + 1} / 6 detected`;
    if (i === 5) { badge.textContent = '✓ 6 / 6 checked in'; badge.classList.add('done'); }
  }, reduce ? 0 : 900 + i * 450));
});

/* travel: draw route, move car, count km/min, show odo + claim */
const route = $('#route'), len = route.getTotalLength(), car = $('#car');
route.style.strokeDasharray = len; route.style.strokeDashoffset = len;
onView($('#mapCard'), () => {
  const dur = reduce ? 1 : 3200, t0 = performance.now();
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    route.style.strokeDashoffset = len * (1 - e);
    const pt = route.getPointAtLength(len * e); car.setAttribute('cx', pt.x); car.setAttribute('cy', pt.y);
    $('#km').textContent = (18.4 * e).toFixed(1); $('#min').textContent = Math.round(42 * e);
    if (p < 1) requestAnimationFrame(tick);
    else { $('#dest').setAttribute('opacity', 1); $('#odo').classList.add('on'); setTimeout(() => $('#claim').classList.add('on'), reduce ? 0 : 900); }
  })(t0);
});

/* features: full product feature list */
const I = {
  face:'<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="10" r="3"/><path d="M7.5 17a5 5 0 0 1 9 0"/>',
  group:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  geofence:'<circle cx="12" cy="10" r="2.5"/><circle cx="12" cy="10" r="6" opacity=".45"/><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/>',
  clockin:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5 5-5.5"/>',
  route:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  sync:'<path d="M20 11a8 8 0 0 0-14.9-3M4 5v3h3M4 13a8 8 0 0 0 14.9 3M20 19v-3h-3"/>',
  dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  pay:'<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',
  music:'<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
  receipt:'<path d="M5 3v18l2.5-1.5L10 21l2-1.5 2 1.5 2.5-1.5L19 21V3l-2.5 1.5L14 3l-2 1.5L10 3 7.5 4.5z"/><path d="M9 9h6M9 13h6"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  admin:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M17 3l1.5 1.5L21 2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  gps:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M9 7l1.5-3h3L15 7"/>',
  ocr:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 10h8M8 14h5"/>',
  todo:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l3 3 5.5-6.5"/>',
  hand:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/>',
  usercheck:'<circle cx="10" cy="8" r="3.5"/><path d="M3 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M16.5 4.5l2 2 3.5-4"/>',
  link:'<path d="M9.5 14.5l5-5"/><path d="M11 6.5 12.8 4.7a4 4 0 0 1 5.6 5.6L16.6 12"/><path d="M13 17.5l-1.8 1.8a4 4 0 0 1-5.6-5.6L7.4 12"/>',
  history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 19.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5M16 13.5c3 .2 5.5 2.7 5.5 6"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'
};
const F = [
  /* ── Mobile App ── */
  ['clockin','1-Tap Check-In / Check-Out','Quick one-tap attendance marking, with GPS location captured automatically with every punch.','app'],
  ['geofence','Geofenced Check-In','Attendance is restricted — employees can only check in inside their allowed site or office radius.','app'],
  ['face','Face Recognition Attendance','Selfie photos are verified instantly by AI face recognition during check-in. No more buddy punching.','app'],
  ['usercheck','Face Registration Requests','New face profiles are sent to admins for approval before face check-in can be used.','app'],
  ['bell','Shift Reminders & Alarms','Automated alarms before shift start and end times, with a 5-minute snooze option.','app'],
  ['music','Custom Alarm Sounds','Choose system ringtones or pick any custom music or audio file for shift alarms.','app'],
  ['gps','Live GPS Tracking','Automatic background location tracking during field duties and trips.','app'],
  ['calendar','Scheduled Trips','Employees see their assigned site visits and field trips in one place.','app'],
  ['bell','Upcoming Trip Reminders','Automated reminders for scheduled field trips, with configurable notification timing.','app'],
  ['sync','Attendance-Based Trip Tracking','A journey starts automatically when an employee checks in and ends when they check out.','app'],
  ['camera','Odometer Tracking','Start and end odometer readings captured with photos during every trip.','app'],
  ['ocr','AI Odometer OCR','AI reads odometer values from the photos automatically and calculates trip distance.','app'],
  ['hand','Manual Trip Management','Start and manage trips manually whenever automatic tracking is not enabled.','app'],
  ['receipt','Expense Claims','Create and submit expense claims directly from completed trips.','app'],
  ['todo','ToDo Management','Assigned tasks, scheduled trips and related activities in one list.','app'],
  ['phone','Push Notifications','Shift reminders, trip reminders and important app notifications, delivered instantly.','app'],
  /* ── Web Dashboard & Admin ── */
  ['map','Live Tracking Map','See real-time map locations of all field employees, live.','web'],
  ['dash','NetraNext Dashboard','One overview of daily attendance status, active trips and field activities.','web'],
  ['clockin','Attendance Management','Monitor employee check-in/check-out records and full attendance information.','web'],
  ['route','Trip Details','Detailed routes, start/end locations, distance statistics, odometer readings and journey timelines.','web'],
  ['geofence','Location & Geofence Setup','Create office and site boundaries with custom radius settings.','web'],
  ['pin','Employee Location Assignment','Assign specific work sites to individual employees.','web'],
  ['shield','Check-In Approvals','Approve or reject out-of-geofence check-in requests from one queue.','web'],
  ['usercheck','Face Registration Approval','A dedicated admin workspace to approve new employee face enrollment photos.','web'],
  ['history','Trip History Management','View employee trip records, distance covered and route maps.','web'],
  ['users','Employee-Based Trip History','Trip history filtered by user and employee, respecting permission rules.','web'],
  ['link','Employee–User Mapping','Connect mobile app user accounts with Frappe HR Employee records.','web'],
  ['todo','ToDo Management','Manage employee tasks, scheduled trips and upcoming field activities.','web'],
  ['receipt','Expense Claims Management','Review and manage expense claims submitted by employees.','web'],
  ['gear','System Settings','Centralized configuration for tracking frequency, geofence rules, attendance and trips.','web'],
  ['sync','Attendance-Based Trip Settings','Toggle automatic trip tracking on or off based on attendance check-in/check-out.','web'],
  ['camera','Odometer Configuration','Enable odometer tracking and configure readings as editable or read-only.','web']
];
const grid = $('#fgrid');
grid.innerHTML = F.map(([ic, t, d, g], i) => `<article class="card reveal" data-g="${g}" style="--d:${(i % 3) * .07}s"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[ic]}</svg></div><h3>${t}</h3><p>${d}</p></article>`).join('');
$$('.card', grid).forEach(c => {
  io.observe(c);
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
});
const tabBtns = $$('.tabs button');
function selectTab(b) {
  tabBtns.forEach(x => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
  let k = 0;
  $$('.card', grid).forEach(c => {
    const show = b.dataset.f === 'all' || c.dataset.g === b.dataset.f;
    c.classList.toggle('hide', !show); c.classList.remove('pop');
    if (show) { c.classList.add('in'); void c.offsetWidth; c.style.animationDelay = (k++ * .05) + 's'; c.classList.add('pop'); }
  });
  if (b.dataset.f !== 'all') track('feature_category_changed', { category: b.dataset.f });
}
tabBtns.forEach(b => {
  b.onclick = () => selectTab(b);
  b.addEventListener('keydown', e => {
    const i = tabBtns.indexOf(b);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); const n = tabBtns[(i + 1) % tabBtns.length]; n.focus(); selectTab(n); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); const n = tabBtns[(i - 1 + tabBtns.length) % tabBtns.length]; n.focus(); selectTab(n); }
    if (e.key === 'Home') { e.preventDefault(); tabBtns[0].focus(); selectTab(tabBtns[0]); }
    if (e.key === 'End') { e.preventDefault(); tabBtns[tabBtns.length - 1].focus(); selectTab(tabBtns[tabBtns.length - 1]); }
  });
});

/* how-it-works progress follows scroll */
const steps = $$('.step'), bar = $('#bar'), stepsEl = $('#steps');
function stepsProgress() {
  const r = stepsEl.getBoundingClientRect();
  const p = Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (r.height + innerHeight * .3)));
  bar.style.width = p * 100 + '%';
  steps.forEach((s, i) => s.classList.toggle('lit', p >= i / 3.2));
}
stepsProgress();

/* FAQ: one open at a time */
$$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.faq details').forEach(o => o !== d && (o.open = false)); }));

/* ── demo form: validation + backend submission (endpoint in config.js) ── */
(function demoForm() {
  const form = $('#demoForm'), btn = $('#demoSubmit'), status = $('#formStatus');
  if (!form) return;
  const started = Date.now();
  let submitting = false, formStartTracked = false;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[+]?[\d\s().-]{7,18}$/;

  form.addEventListener('input', () => { if (!formStartTracked) { formStartTracked = true; track('demo_form_started'); } }, { passive: true });

  function setErr(name, msg) {
    const el = form.elements[name], err = $('#f-' + name + '-err');
    if (el) el.classList.toggle('invalid', !!msg);
    if (err) { if (msg) { err.textContent = msg; err.hidden = false; } else err.hidden = true; }
    return !msg;
  }
  function validate() {
    const v = n => (form.elements[n].value || '').trim();
    let ok = true;
    ok = setErr('name', v('name').length >= 2 ? '' : 'Please enter your full name.') && ok;
    ok = setErr('email', EMAIL_RE.test(v('email')) ? '' : 'Please enter a valid work email.') && ok;
    ok = setErr('company', v('company') ? '' : 'Please enter your company name.') && ok;
    ok = setErr('phone', PHONE_RE.test(v('phone')) ? '' : 'Please enter a valid phone number.') && ok;
    ok = setErr('size', v('size') ? '' : 'Please select your workforce size.') && ok;
    ok = setErr('industry', v('industry') ? '' : 'Please select your industry.') && ok;
    ok = setErr('message', v('message').length <= CFG.demoForm.maxMessageLength ? '' : 'Message is too long.') && ok;
    return ok;
  }
  function showStatus(msg, info) {
    status.textContent = msg; status.classList.toggle('info', !!info); status.hidden = !msg;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (submitting) return;                       // no duplicate submissions
    showStatus('');
    // honeypot + timing trap (spam bots fill the hidden field / submit instantly)
    if ((form.elements.website.value || '').trim() !== '') return;
    if (CFG.demoForm.minSubmitSeconds && (Date.now() - started) / 1000 < CFG.demoForm.minSubmitSeconds) {
      showStatus('Please take a moment to review the form before submitting.'); return;
    }
    if (!validate()) { showStatus('Please fix the highlighted fields.'); return; }

    const endpoint = (CFG.demoForm.endpoint || '').trim();
    if (!endpoint) {
      // honest state: no backend configured yet (see config.js)
      showStatus('Online demo requests are not enabled yet. Please contact us directly — we will enable this form once our backend is live.', true);
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    delete data.website;
    submitting = true;
    btn.disabled = true; btn.classList.add('loading');
    showStatus('Submitting your request…', true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign(data, { elapsedMs: Date.now() - started }))
      });
      if (!res.ok) throw new Error('Server responded ' + res.status);
      form.classList.add('sent');
      track('demo_form_submitted', { success: true });
    } catch (err) {
      submitting = false;
      btn.disabled = false; btn.classList.remove('loading');
      // all entered data is preserved on failure
      showStatus('Something went wrong while submitting. Please try again, or reach out to us directly. (' + (err && err.message ? err.message : 'network error') + ')');
      track('demo_form_submitted', { success: false });
    }
  });
})();
}
