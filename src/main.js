import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Adaptive Sticky Header Theme (dark charcoal <-> pure white <-> pastel blue)
const header = document.getElementById('site-header');
const themedBands = Array.from(document.querySelectorAll('[data-header-theme]'));

const updateHeaderTheme = () => {
  if (!header || !themedBands.length) return;
  const probeY = header.offsetHeight + 4;
  let activeTheme = themedBands[0].dataset.headerTheme || 'dark';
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

// 2. Mobile Navigation Drawer
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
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
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
  });
}

// 3. Smooth Scroll (Lenis + GSAP ticker)
if (!prefersReducedMotion) {
  const lenis = new Lenis({ duration: 1.0, smoothWheel: true });
  lenis.on('scroll', () => {
    ScrollTrigger.update();
    updateHeaderTheme();
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// 4. Hero chips pop in; receipt price bars fill when scrolled into view
if (!prefersReducedMotion) {
  gsap.from('.say-chip', { y: 16, opacity: 0, duration: 0.6, stagger: 0.18, delay: 0.2, ease: 'back.out(1.6)' });
  gsap.from('.hero__receipt', { y: 24, opacity: 0, duration: 0.7, delay: 0.7, ease: 'power3.out' });
  gsap.from('.price-row__bar', {
    scaleX: 0,
    transformOrigin: 'left center',
    duration: 0.9,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.price-board', start: 'top 75%' },
  });
}


// 5b. Section 3 Comparison Filter Tabs & Section 4 Pending <-> Confirmed Phone Swap
const compareWinners = {
  termurah: 'Klinik Sehat · Rp75.000 (Harga tetap)',
  terdekat: 'Klinik Sehat · 1,2 km dari lokasi Anda',
  tercepat: 'RSUP Dr. Sardjito · Slot hari ini 14.00',
};
const compareTabs = Array.from(document.querySelectorAll('[data-compare-mode]'));
const compareWinnerText = document.getElementById('compare-winner-text');
compareTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const mode = tab.dataset.compareMode;
    compareTabs.forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
    if (compareWinnerText && compareWinners[mode]) {
      compareWinnerText.textContent = compareWinners[mode];
    }
  });
});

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
const bookingStateBtns = Array.from(document.querySelectorAll('[data-booking-state]'));
const bookingPhoneImg = document.getElementById('booking-phone-img');
const bookingPhoneZoom = document.getElementById('booking-phone-zoom');
const bookingStateNote = document.getElementById('booking-state-note');

bookingStateBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cfg = bookingStates[btn.dataset.bookingState];
    if (!cfg) return;
    bookingStateBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    if (bookingPhoneImg) {
      bookingPhoneImg.src = cfg.file;
      bookingPhoneImg.alt = cfg.alt;
    }
    if (bookingPhoneZoom) {
      bookingPhoneZoom.dataset.zoomSrc = cfg.file;
      bookingPhoneZoom.dataset.zoomTitle = cfg.title;
    }
    if (bookingStateNote) bookingStateNote.textContent = cfg.note;
  });
});

// 6. Interactive Living Bento Controls
// 6b. VariantSelector Radio + Live CTA
const variantRadios = Array.from(document.querySelectorAll('.variant-radio[data-variant]'));
const variantCta = document.getElementById('variant-cta');
const variantFeedback = document.getElementById('variant-feedback');

variantRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    if (variantCta) variantCta.textContent = `Booking ${radio.dataset.price}`;
    if (variantFeedback) variantFeedback.textContent = '';
  });
});

if (variantCta && variantFeedback) {
  variantCta.addEventListener('click', () => {
    const picked = variantRadios.find((r) => r.checked);
    const label = picked ? picked.dataset.variant : 'Paket Dasar';
    variantFeedback.textContent = `Pilihan ${label} siap dilanjutkan di aplikasi LINTASA.`;
  });
}

// 6c. Neutral Lab Chart Point Selector + Reactive SVG Dot Ring
const chartBtns = Array.from(document.querySelectorAll('.chart-pt-btn'));
const chartDots = Array.from(document.querySelectorAll('.chart-dot'));
const chartReadout = document.getElementById('chart-readout');
chartBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = btn.dataset.ptIdx;
    chartBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    chartDots.forEach((dot) => {
      const active = dot.dataset.dotIdx === idx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('r', active ? '7' : '5');
      dot.setAttribute('fill', active ? '#5B8DB8' : '#23262F');
    });
    if (chartReadout && btn.dataset.pt) chartReadout.textContent = btn.dataset.pt;
  });
});

// 6d. Privacy Consent Independent Switches
document.querySelectorAll('.consent-switch').forEach((sw) => {
  sw.addEventListener('click', () => {
    const next = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(next));
    const label = document.getElementById(sw.dataset.switchTarget || '');
    if (label) label.textContent = next ? 'Aktif' : 'Nonaktif';
  });
});

// 7. Centered Interactive 6-Screen Showcase
const showcaseItems = [
  { file: 'b01-home.png', title: 'Beranda', caption: 'Jadwal mendatang dan pintasan utama.' },
  { file: 'c01-healthcare.png', title: 'Cari Faskes', caption: 'Telusuri RS, klinik, lab, dan dokter terdekat.' },
  { file: 'd02-comparison.png', title: 'Bandingkan', caption: 'Sandingkan biaya dan jadwal tiga faskes sekaligus.' },
  { file: 'e02-schedule.png', title: 'Booking', caption: 'Pilih jadwal kunjungan lalu pantau statusnya.' },
  { file: 'g01-insights.png', title: 'Hasil Lab', caption: 'Pantau tren lab dengan rentang acuan netral.' },
  { file: 'i02-chat.png', title: 'Asisten', caption: 'Tanyakan istilah medis dengan batasan jelas.' },
];

let activeShowcaseIdx = 0;
const showcaseCaption = document.getElementById('showcase-caption');
const showcaseActiveImg = document.getElementById('showcase-active-img');
const showcaseZoomTrigger = document.getElementById('showcase-zoom-trigger');
const showcaseThumbBtns = Array.from(document.querySelectorAll('[data-slot]'));
const showcasePills = Array.from(document.querySelectorAll('[data-showcase-idx]'));

const renderShowcase = (idx) => {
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

    let img = btn.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.width = 786;
      img.height = 1704;
      img.loading = 'lazy';
      btn.appendChild(img);
    }
    img.src = `assets/screens/${item.file}`;
    img.alt = item.title;
  });

  showcasePills.forEach((pill) => {
    pill.setAttribute('aria-pressed', String(Number(pill.dataset.showcaseIdx) === activeShowcaseIdx));
  });
};

showcaseThumbBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    renderShowcase(Number(btn.dataset.targetIdx || 0));
  });
});

showcasePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    renderShowcase(Number(pill.dataset.showcaseIdx || 0));
  });
});

renderShowcase(0);

// 8. Lightbox & Download Dialogs
const dialog = document.getElementById('screen-dialog');
const dialogImg = document.getElementById('dialog-img');
const dialogTitle = document.getElementById('dialog-title');
const dialogClose = document.querySelector('[data-dialog-close]');
let lastTrigger = null;

if (dialog && dialogImg && dialogTitle) {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom-src]');
    if (!trigger) return;
    lastTrigger = trigger;
    const innerImg = trigger.querySelector('img');
    dialogImg.src = trigger.dataset.zoomSrc;
    dialogImg.alt = innerImg ? innerImg.alt : trigger.dataset.zoomTitle || 'Layar LINTASA';
    dialogTitle.textContent = trigger.dataset.zoomTitle || 'Pratinjau layar';
    dialog.showModal();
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

const downloadDialog = document.getElementById('download-dialog');
const downloadPlatform = document.getElementById('download-dialog-platform');
const downloadClose = document.querySelector('[data-download-close]');
let lastDownloadTrigger = null;

if (downloadDialog && downloadPlatform) {
  document.querySelectorAll('[data-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastDownloadTrigger = btn;
      downloadPlatform.textContent = btn.dataset.store || 'iOS & Android';
      downloadDialog.showModal();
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

// 9. Progressive Reveal for Section Content
const revealEls = document.querySelectorAll('[data-reveal]');
if (revealEls.length) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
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
      { rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));
  }
}
