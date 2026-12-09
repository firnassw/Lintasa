export type HeaderTheme = 'blue' | 'light' | 'dark' | 'pink';

export type CompareMode = 'termurah' | 'terdekat' | 'tercepat';

export type BookingStatus = 'pending' | 'confirmed';

export interface ZoomScreen {
  src: string;
  title: string;
  alt: string;
}

export interface NavLinkItem {
  href: string;
  label: string;
  isCta?: boolean;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { href: '#cara-kerja', label: 'Cara kerja' },
  { href: '#fitur', label: 'Fitur' },
  { href: '#jelajah', label: 'Layar' },
  { href: '#tanya', label: 'Tanya' },
  { href: '#unduh', label: 'Unduh LINTASA', isCta: true },
];

export const HERO_CHIPS = [
  { text: '“Cek darah terdekat berapa?”', tilt: '-3deg', dotClass: 'bg-pink-strong', offsetClass: '' },
  { text: '“Jadwal besok udah pasti?”', tilt: '2deg', dotClass: 'bg-brand-blue-ink', offsetClass: 'ml-10 max-[42rem]:ml-0' },
  { text: '“Hasil lab Mei di mana?”', tilt: '-1.5deg', dotClass: 'bg-pink-strong', offsetClass: 'ml-4 max-[42rem]:ml-0' },
] as const;

export const ASK_CLOUD = [
  { text: 'Cek darah berapa?', tilt: '-2deg' },
  { text: 'Yang paling dekat mana?', tilt: '1.5deg' },
  { text: 'Ada slot hari ini?', tilt: '-1deg' },
  { text: 'Harganya tetap atau estimasi?', tilt: '2deg' },
  { text: 'Jadwal udah dikonfirmasi?', tilt: '-1.5deg' },
  { text: 'PDF lab bulan lalu', tilt: '1deg' },
  { text: 'Gula 94 itu normal?', tilt: '-2deg' },
  { text: 'LDL itu apa?', tilt: '1.5deg' },
  { text: 'Paket lengkap beda berapa?', tilt: '-1deg' },
  { text: 'Matikan ringkasan asisten', tilt: '2deg' },
] as const;

export interface FacilityPrice {
  id: 'sardjito' | 'sentosa' | 'sehat';
  name: string;
  meta: string;
  amount: number;
  widthPercent: string;
}

export const FACILITY_PRICES: readonly FacilityPrice[] = [
  { id: 'sardjito', name: 'RSUP Sardjito', meta: '2,4 km', amount: 185000, widthPercent: '100%' },
  { id: 'sentosa', name: 'Klinik Sentosa', meta: 'estimasi', amount: 150000, widthPercent: '81%' },
  { id: 'sehat', name: 'Klinik Sehat', meta: '1,2 km', amount: 75000, widthPercent: '41%' },
];

export interface CompareModeConfig {
  mode: CompareMode;
  label: string;
  row: FacilityPrice['id'];
  text: string;
}

export const COMPARE_MODES: readonly CompareModeConfig[] = [
  {
    mode: 'termurah',
    label: 'Termurah',
    row: 'sehat',
    text: 'Klinik Sehat · Rp75.000 (Harga tetap)',
  },
  {
    mode: 'terdekat',
    label: 'Terdekat',
    row: 'sehat',
    text: 'Klinik Sehat · 1,2 km dari lokasi Anda',
  },
  {
    mode: 'tercepat',
    label: 'Tercepat',
    row: 'sardjito',
    text: 'RSUP Dr. Sardjito · Slot hari ini 14.00',
  },
];

export interface BookingStateConfig {
  status: BookingStatus;
  label: string;
  file: string;
  title: string;
  alt: string;
  note: string;
}

export const BOOKING_STATES: Record<BookingStatus, BookingStateConfig> = {
  pending: {
    status: 'pending',
    label: 'Pending',
    file: 'assets/screens/e05-pending.png',
    title: 'Status Booking Pending',
    alt: 'Layar status booking menunggu konfirmasi klinik',
    note: 'Menunggu konfirmasi klinik.',
  },
  confirmed: {
    status: 'confirmed',
    label: 'Confirmed',
    file: 'assets/screens/e05-confirmed.png',
    title: 'Status Booking Confirmed',
    alt: 'Layar status booking telah dikonfirmasi',
    note: 'Slot Anda sudah dikonfirmasi klinik.',
  },
};

export interface LabArchiveItem {
  title: string;
  meta: string;
  badge: string;
  source: 'provider' | 'self';
}

export const LAB_ARCHIVE_ITEMS: readonly LabArchiveItem[] = [
  {
    title: 'Darah lengkap',
    meta: '12 Mei · RSUP Dr. Sardjito',
    badge: 'Terverifikasi',
    source: 'provider',
  },
  {
    title: 'Resep kontrol',
    meta: '28 Apr · foto pribadi',
    badge: 'Diunggah sendiri',
    source: 'self',
  },
];

export interface ServicePackage {
  id: string;
  name: string;
  desc: string;
  price: string;
}

export const SERVICE_PACKAGES: readonly ServicePackage[] = [
  {
    id: 'var-dasar',
    name: 'Paket Dasar',
    desc: 'Darah dan trombosit',
    price: 'Rp185.000',
  },
  {
    id: 'var-lengkap',
    name: 'Paket Lengkap',
    desc: 'Darah, gula, kolesterol',
    price: 'Rp340.000',
  },
];

export interface GlucosePoint {
  index: number;
  date: string;
  cx: number;
  cy: number;
  readout: string;
}

export const GLUCOSE_POINTS: readonly GlucosePoint[] = [
  { index: 0, date: '3 Mar', cx: 56, cy: 62, readout: '3 Mar: 92 mg/dL (acuan 70–99)' },
  { index: 1, date: '14 Apr', cx: 156, cy: 46, readout: '14 Apr: 96 mg/dL (acuan 70–99)' },
  { index: 2, date: '12 Mei', cx: 264, cy: 54, readout: '12 Mei: 94 mg/dL (acuan 70–99)' },
  { index: 3, date: '28 Jun', cx: 368, cy: 66, readout: '28 Jun: 91 mg/dL (acuan 70–99)' },
];

export interface PrivacyControl {
  id: 'provider' | 'assistant';
  labelId: string;
  title: string;
  subtitle: string;
}

export const PRIVACY_CONTROLS: readonly PrivacyControl[] = [
  {
    id: 'provider',
    labelId: 'lbl-provider',
    title: 'Integrasi Provider',
    subtitle: 'Hasil RS mitra',
  },
  {
    id: 'assistant',
    labelId: 'lbl-assistant',
    title: 'Ringkasan Asisten',
    subtitle: 'Dokumen pilihan',
  },
];

export interface ShowcaseScreen {
  file: string;
  title: string;
  caption: string;
}

export const SHOWCASE_SCREENS: readonly ShowcaseScreen[] = [
  { file: 'b01-home.png', title: 'Beranda', caption: 'Jadwal mendatang dan pintasan utama.' },
  { file: 'c01-healthcare.png', title: 'Cari Faskes', caption: 'Telusuri RS, klinik, lab, dan dokter terdekat.' },
  { file: 'd02-comparison.png', title: 'Bandingkan', caption: 'Sandingkan biaya dan jadwal tiga faskes sekaligus.' },
  { file: 'e02-schedule.png', title: 'Booking', caption: 'Pilih jadwal kunjungan lalu pantau statusnya.' },
  { file: 'g01-insights.png', title: 'Hasil Lab', caption: 'Pantau tren lab dengan rentang acuan netral.' },
  { file: 'i02-chat.png', title: 'Asisten', caption: 'Tanyakan istilah medis dengan batasan jelas.' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Apakah LINTASA gratis?',
    answer: 'Ya. Cari faskes, bandingkan biaya, dan arsip medis gratis.',
  },
  {
    question: 'Seberapa akurat harganya?',
    answer: 'Harga dari faskes ditandai Harga tetap. Kalau faskes hanya memberi kisaran, harganya ditandai Estimasi.',
  },
  {
    question: 'Kenapa status booking awalnya Pending?',
    answer: 'Booking menunggu konfirmasi resmi faskes sebelum menjadi Confirmed.',
  },
  {
    question: 'Apa beda Terverifikasi dan Diunggah sendiri?',
    answer: 'Terverifikasi berasal dari mitra RS. Diunggah sendiri adalah file pribadi Anda.',
  },
  {
    question: 'Apakah asisten bisa mendiagnosis?',
    answer: 'Tidak. Asisten menjelaskan istilah umum dan bukan pengganti dokter.',
  },
  {
    question: 'Tersedia di perangkat apa?',
    answer: 'Tersedia di App Store (iOS) dan Google Play (Android).',
  },
];

export const STORE_OPTIONS = [
  { label: 'App Store', store: 'App Store (iOS)', variant: 'primary' },
  { label: 'Google Play', store: 'Google Play (Android)', variant: 'quiet' },
] as const;
