import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// 1. Adaptive sticky header: theme follows the band underneath, hides on scroll down
const header = $('#site-header');
const themedBands = $$('[data-header-theme]');
const mobileMenu = $('#mobile-menu');

const updateHeaderTheme = () => {
  if (!header || !themedBands.length) return;
  const probeY = header.offsetHeight + 4;
  let activeTheme = themedBands[0].dataset.headerTheme || 'light';
  for (const band of themedBands) {
    const rect = band.getBoundingClientRect();
    if (Math.round(rect.top) <= probeY && Math.round(rect.bottom) > probeY) {
      activeTheme = band.dataset.headerTheme || activeTheme;
      break;
    }
  }
  header.dataset.theme = activeTheme;
};

window.addEventListener('scroll', updateHeaderTheme, { passive: true });
window.addEventListener('resize', updateHeaderTheme, { passive: true });
updateHeaderTheme();

if (motion && header) {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const menuOpen = mobileMenu && !mobileMenu.hidden;
      header.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 320 && !menuOpen);
    },
  });
}

// 2. Mobile navigation drawer
const navToggle = $('.nav-toggle');
if (navToggle && mobileMenu) {
  const closeMenu = (restoreFocus) => {
    mobileMenu.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) navToggle.focus();
  };

  navToggle.addEventListener('click', () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    navToggle.setAttribute('aria-expanded', String(opening));
    header?.classList.remove('is-hidden');
  });

  $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => closeMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
  });
}

// 3. Smooth scroll (Lenis on the GSAP ticker) with smooth anchor jumps
if (motion) {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -80 } });
  lenis.on('scroll', () => {
    ScrollTrigger.update();
    updateHeaderTheme();
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// 4. Word-by-word headline helper (keeps the full sentence for screen readers)
const splitWords = (el) => {
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.setAttribute('aria-label', text);
  el.textContent = '';
  text.split(' ').forEach((word, i) => {
    if (i) el.append(' ');
    const span = document.createElement('span');
    span.className = 'w';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = word;
    el.append(span);
  });
  return $$('.w', el);
};

const riseWords = (words, extra = {}) =>
  gsap.from(words, {
    yPercent: 70,
    rotate: 4,
    opacity: 0,
    duration: 0.9,
    stagger: 0.07,
    ease: 'power4.out',
    ...extra,
  });

// 5. Hero entrance, idle float, scroll parallax
if (motion) {
  const heroWords = splitWords($('.hero h1'));
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .add(riseWords(heroWords))
    .from('.hero__lead', { y: 24, opacity: 0, duration: 0.7 }, '-=0.6')
    .from('.hero__copy .btn', { y: 20, opacity: 0, scale: 0.94, duration: 0.6, ease: 'back.out(2)' }, '-=0.45')
    .from('.hero__phone', { y: 80, opacity: 0, rotate: 6, duration: 1.1, ease: 'power4.out' }, 0.15)
    .from('.say-chip', { x: -30, scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.14, ease: 'back.out(2.2)' }, 0.6)
    .from('.hero__receipt', { y: 60, rotate: -14, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, 0.95)
    .from('.icon-strip__item', { y: 24, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.9);

  // Gentle idle float once the entrance has played
  gsap.to('.hero__phone .phone-frame', { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 });
  gsap.to('.hero__receipt', { rotate: -1, y: -6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
  $$('.say-chip').forEach((chip, i) => {
    gsap.to(chip, { y: i % 2 ? 5 : -5, duration: 2.2 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
  });

  // Layers drift at different speeds as the hero scrolls away
  const heroScroll = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to('.hero__phone', { yPercent: -12, ease: 'none', scrollTrigger: heroScroll });
  gsap.to('.hero__chips', { y: -110, ease: 'none', scrollTrigger: heroScroll });
  gsap.to('.hero__receipt', { yPercent: -45, ease: 'none', scrollTrigger: heroScroll });
  gsap.to('.hero__copy', { y: 60, opacity: 0.35, ease: 'none', scrollTrigger: heroScroll });
}

// 6. Section headings and scenario quotes rise word by word on scroll
if (motion) {
  $$('.band__head h2, h2.quote, h3.quote, .faq-head h2, .closing-wrap h2').forEach((el) => {
    riseWords(splitWords(el), {
      duration: 0.8,
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Question cloud pops in like bubbles
  gsap.from('.ask-cloud li', {
    scale: 0.4,
    y: 30,
    opacity: 0,
    duration: 0.55,
    stagger: { each: 0.05, from: 'center' },
    ease: 'back.out(2.4)',
    scrollTrigger: { trigger: '.ask-cloud', start: 'top 85%', once: true },
  });

  // Receipt and booking phone tilt into place with the scroll
  gsap.fromTo('.price-board', { rotate: -7, y: 80 }, {
    rotate: -1.5,
    y: 0,
    ease: 'none',
    scrollTrigger: { trigger: '#harga', start: 'top bottom', end: 'center center', scrub: 0.8 },
  });
  gsap.fromTo('#booking .phone-frame', { rotate: 6, y: 90 }, {
    rotate: 0,
    y: 0,
    ease: 'none',
    scrollTrigger: { trigger: '#booking', start: 'top bottom', end: 'center center', scrub: 0.8 },
  });

  // Showcase side thumbnails fan out
  gsap.from('.showcase-side', {
    x: (i) => (i < 2 ? 80 : -80),
    opacity: 0,
    duration: 0.9,
    stagger: 0.06,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.showcase-stage', start: 'top 80%', once: true },
  });

  // Closing app icon spins in, then bobs
  gsap.from('.closing-app-icon', {
    scale: 0.3,
    rotate: -180,
    opacity: 0,
    duration: 1,
    ease: 'back.out(1.8)',
    scrollTrigger: { trigger: '.closing-band', start: 'top 75%', once: true },
  });
  gsap.from('.closing-actions .btn', {
    y: 24,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: '.closing-actions', start: 'top 90%', once: true },
  });
}

// 7. Receipt: bars fill and prices count up when it scrolls into view
const priceRows = $$('.price-row');
if (motion && priceRows.length) {
  const fmt = (n) => `Rp${Math.round(n).toLocaleString('id-ID')}`;
  const amounts = $$('.price-row__amt').map((el) => {
    const target = Number(el.textContent.replace(/\D/g, ''));
    el.textContent = 'Rp0';
    return { el, target };
  });

  ScrollTrigger.create({
    trigger: '.price-board',
    start: 'top 75%',
    once: true,
    onEnter: () => {
      gsap.from('.price-row__bar', { scaleX: 0, transformOrigin: 'left center', duration: 1, stagger: 0.15, ease: 'power3.out' });
      amounts.forEach(({ el, target }, i) => {
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 1.2,
          delay: i * 0.15,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = fmt(counter.v); },
          onComplete: () => { el.textContent = `Rp${target.toLocaleString('id-ID')}`; },
        });
      });
      gsap.from('.compare-winner', { scale: 0.7, opacity: 0, duration: 0.6, delay: 0.9, ease: 'back.out(2.4)' });
    },
  });
}

// 8. Compare tabs: winner row moves, winner label pops
const compareModes = {
  termurah: { row: 'sehat', text: 'Klinik Sehat · Rp75.000 (Harga tetap)' },
  terdekat: { row: 'sehat', text: 'Klinik Sehat · 1,2 km dari lokasi Anda' },
  tercepat: { row: 'sardjito', text: 'RSUP Dr. Sardjito · Slot hari ini 14.00' },
};
const compareTabs = $$('[data-compare-mode]');
const compareWinnerText = $('#compare-winner-text');

compareTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const cfg = compareModes[tab.dataset.compareMode];
    if (!cfg) return;
    compareTabs.forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
    priceRows.forEach((row) => row.classList.toggle('price-row--best', row.dataset.faskes === cfg.row));
    if (compareWinnerText) compareWinnerText.textContent = cfg.text;
    if (motion) {
      const bestBar = $(`.price-row[data-faskes="${cfg.row}"] .price-row__bar`);
      if (bestBar) gsap.fromTo(bestBar, { scaleX: 0.6, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.6)' });
      if (compareWinnerText) gsap.fromTo(compareWinnerText, { y: 10, opacity: 0, rotate: -4 }, { y: 0, opacity: 1, rotate: 0, duration: 0.45, ease: 'back.out(2.4)' });
    }
  });
});

// 9. Booking status: phone screen crossfades between Pending and Confirmed
const bookingStates = {
  pending: {
    file: 'assets/screens/e05-pending.png',
    title: 'Status Booking Pending',
    alt: 'Layar status booking menunggu konfirmasi klinik',
    note: 'Menunggu konfirmasi klinik.',
  },
  confirmed: {
    file: 'assets/screens/e05-confirmed.png',
    title: 'Status Booking Confirmed',
    alt: 'Layar status booking telah dikonfirmasi',
    note: 'Slot Anda sudah dikonfirmasi klinik.',
  },
};
const bookingStateBtns = $$('[data-booking-state]');
const bookingPhoneImg = $('#booking-phone-img');
const bookingPhoneZoom = $('#booking-phone-zoom');
const bookingStateNote = $('#booking-state-note');

bookingStateBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cfg = bookingStates[btn.dataset.bookingState];
    if (!cfg) return;
    bookingStateBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    if (bookingPhoneImg) {
      bookingPhoneImg.src = cfg.file;
      bookingPhoneImg.alt = cfg.alt;
      if (motion) gsap.fromTo(bookingPhoneImg, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    }
    if (bookingPhoneZoom) {
      bookingPhoneZoom.dataset.zoomSrc = cfg.file;
      bookingPhoneZoom.dataset.zoomTitle = cfg.title;
    }
    if (bookingStateNote) {
      bookingStateNote.textContent = cfg.note;
      if (motion) gsap.fromTo(bookingStateNote, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 });
    }
  });
});

// 10. Package selector: CTA price updates with a small punch
const variantRadios = $$('.variant-radio[data-variant]');
const variantCta = $('#variant-cta');
const variantFeedback = $('#variant-feedback');

variantRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    if (variantCta) {
      variantCta.textContent = `Booking ${radio.dataset.price}`;
      if (motion) gsap.fromTo(variantCta, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    }
    if (variantFeedback) variantFeedback.textContent = '';
  });
});

if (variantCta && variantFeedback) {
  variantCta.addEventListener('click', () => {
    const picked = variantRadios.find((r) => r.checked);
    const label = picked ? picked.dataset.variant : 'Paket Dasar';
    variantFeedback.textContent = `Pilihan ${label} siap dilanjutkan di aplikasi LINTASA.`;
    if (motion) gsap.fromTo(variantFeedback, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 });
  });
}

// 11. Lab chart: line draws in on scroll, dots grow smoothly on select
const chartLine = $('.chart-svg polyline');
if (motion && chartLine) {
  const len = chartLine.getTotalLength();
  gsap.fromTo(chartLine, { strokeDasharray: len, strokeDashoffset: len }, {
    strokeDashoffset: 0,
    duration: 1.4,
    ease: 'power2.inOut',
    scrollTrigger: { trigger: '.chart-svg', start: 'top 85%', once: true },
  });
  gsap.from('.chart-dot', {
    scale: 0,
    transformOrigin: 'center',
    duration: 0.4,
    stagger: 0.25,
    delay: 0.3,
    ease: 'back.out(3)',
    scrollTrigger: { trigger: '.chart-svg', start: 'top 85%', once: true },
  });
}

const chartBtns = $$('.chart-pt-btn');
const chartDots = $$('.chart-dot');
const chartReadout = $('#chart-readout');
chartBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = btn.dataset.ptIdx;
    chartBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    chartDots.forEach((dot) => {
      const active = dot.dataset.dotIdx === idx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('fill', active ? '#5B8DB8' : '#23262F');
      if (motion) gsap.to(dot, { attr: { r: active ? 8 : 5 }, duration: 0.35, ease: 'back.out(3)' });
      else dot.setAttribute('r', active ? '7' : '5');
    });
    if (chartReadout && btn.dataset.pt) {
      chartReadout.textContent = btn.dataset.pt;
      if (motion) gsap.fromTo(chartReadout, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 });
    }
  });
});

// 12. Privacy consent switches
$$('.consent-switch').forEach((sw) => {
  sw.addEventListener('click', () => {
    const next = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(next));
    const label = document.getElementById(sw.dataset.switchTarget || '');
    if (label) label.textContent = next ? 'Aktif' : 'Nonaktif';
  });
});

// 13. Assistant chat bubbles type in one after another
if (motion) {
  gsap.from('.chat-demo > *', {
    y: 16,
    scale: 0.92,
    opacity: 0,
    duration: 0.5,
    stagger: 0.5,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: '.chat-demo', start: 'top 85%', once: true },
  });
}

// 14. Screen showcase with crossfade
const showcaseItems = [
  { file: 'b01-home.png', title: 'Beranda', caption: 'Jadwal mendatang dan pintasan utama.' },
  { file: 'c01-healthcare.png', title: 'Cari Faskes', caption: 'Telusuri RS, klinik, lab, dan dokter terdekat.' },
  { file: 'd02-comparison.png', title: 'Bandingkan', caption: 'Sandingkan biaya dan jadwal tiga faskes sekaligus.' },
  { file: 'e02-schedule.png', title: 'Booking', caption: 'Pilih jadwal kunjungan lalu pantau statusnya.' },
  { file: 'g01-insights.png', title: 'Hasil Lab', caption: 'Pantau tren lab dengan rentang acuan netral.' },
  { file: 'i02-chat.png', title: 'Asisten', caption: 'Tanyakan istilah medis dengan batasan jelas.' },
];

let activeShowcaseIdx = 0;
const showcaseCaption = $('#showcase-caption');
const showcaseActiveImg = $('#showcase-active-img');
const showcaseZoomTrigger = $('#showcase-zoom-trigger');
const showcaseThumbBtns = $$('[data-slot]');
const showcasePills = $$('[data-showcase-idx]');

const renderShowcase = (idx, animate = false) => {
  const n = showcaseItems.length;
  activeShowcaseIdx = ((idx % n) + n) % n;
  const active = showcaseItems[activeShowcaseIdx];

  if (showcaseCaption) showcaseCaption.textContent = active.caption;
  if (showcaseActiveImg) {
    showcaseActiveImg.src = `assets/screens/${active.file}`;
    showcaseActiveImg.alt = `Layar ${active.title} LINTASA`;
  }
  if (showcaseZoomTrigger) {
    showcaseZoomTrigger.dataset.zoomSrc = `assets/screens/${active.file}`;
    showcaseZoomTrigger.dataset.zoomTitle = active.title;
  }

  showcaseThumbBtns.forEach((btn) => {
    const offset = Number(btn.dataset.slot || 0);
    const targetIdx = ((activeShowcaseIdx + offset) % n + n) % n;
    const item = showcaseItems[targetIdx];
    btn.dataset.targetIdx = String(targetIdx);
    btn.setAttribute('aria-label', `Tampilkan layar ${item.title}`);
    const img = $('img', btn);
    if (img) {
      img.src = `assets/screens/${item.file}`;
      img.alt = item.title;
    }
  });

  showcasePills.forEach((pill) => {
    pill.setAttribute('aria-pressed', String(Number(pill.dataset.showcaseIdx) === activeShowcaseIdx));
  });

  if (animate && motion) {
    gsap.fromTo(showcaseActiveImg, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    gsap.fromTo($$('.showcase-thumb img'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.04 });
    gsap.fromTo(showcaseCaption, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 });
  }
};

showcaseThumbBtns.forEach((btn) => btn.addEventListener('click', () => renderShowcase(Number(btn.dataset.targetIdx || 0), true)));
showcasePills.forEach((pill) => pill.addEventListener('click', () => renderShowcase(Number(pill.dataset.showcaseIdx || 0), true)));
renderShowcase(0);

// 15. Lightbox & download dialogs
const dialog = $('#screen-dialog');
const dialogImg = $('#dialog-img');
const dialogTitle = $('#dialog-title');
const dialogClose = $('[data-dialog-close]');
let lastTrigger = null;

if (dialog && dialogImg && dialogTitle) {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom-src]');
    if (!trigger) return;
    lastTrigger = trigger;
    const innerImg = $('img', trigger);
    dialogImg.src = trigger.dataset.zoomSrc;
    dialogImg.alt = innerImg ? innerImg.alt : trigger.dataset.zoomTitle || 'Layar LINTASA';
    dialogTitle.textContent = trigger.dataset.zoomTitle || 'Pratinjau layar';
    dialog.showModal();
    if (motion) gsap.fromTo(dialog, { y: 30, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' });
    if (dialogClose) dialogClose.focus();
  });

  if (dialogClose) dialogClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
}

const downloadDialog = $('#download-dialog');
const downloadPlatform = $('#download-dialog-platform');
const downloadClose = $('[data-download-close]');
let lastDownloadTrigger = null;

if (downloadDialog && downloadPlatform) {
  $$('[data-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastDownloadTrigger = btn;
      downloadPlatform.textContent = btn.dataset.store || 'iOS & Android';
      downloadDialog.showModal();
      if (motion) gsap.fromTo(downloadDialog, { y: 30, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' });
      if (downloadClose) downloadClose.focus();
    });
  });

  if (downloadClose) downloadClose.addEventListener('click', () => downloadDialog.close());
  downloadDialog.addEventListener('click', (e) => {
    if (e.target === downloadDialog) downloadDialog.close();
  });
  downloadDialog.addEventListener('close', () => {
    if (lastDownloadTrigger) {
      lastDownloadTrigger.focus();
      lastDownloadTrigger = null;
    }
  });
}

// 16. Section blocks fade and lift into view
const revealEls = $$('[data-reveal]');
if (!motion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revObs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  revealEls.forEach((el) => revObs.observe(el));
}
