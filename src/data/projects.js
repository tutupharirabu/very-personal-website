// Project 06: SpaceRent BTP (replaces 01 and 04, its first two versions)
import sr_Hero from '@/assets/ProjectDetail/06/Dashboard.webp';
import sr_Rooms from '@/assets/ProjectDetail/06/DaftarRuangan.webp';
import sr_Detail from '@/assets/ProjectDetail/06/DetailRuangan.webp';
import sr_Form from '@/assets/ProjectDetail/06/FormPenyewaan.webp';
import sr_Status from '@/assets/ProjectDetail/06/StatusPengajuan.webp';
import sr_mDashboard from '@/assets/ProjectDetail/06/Mobile/Dashboard.webp';
import sr_mRooms from '@/assets/ProjectDetail/06/Mobile/DaftarRuangan.webp';
import sr_mDetail from '@/assets/ProjectDetail/06/Mobile/DetailRuangan.webp';
import sr_mCalendar from '@/assets/ProjectDetail/06/Mobile/Kalender.webp';
import sr_mForm from '@/assets/ProjectDetail/06/Mobile/FormPenyewaan.webp';
import sr_mStatus from '@/assets/ProjectDetail/06/Mobile/StatusPengajuan.webp';

// Project 07: MatchaKo Indonesia (replaces 05, the first landing page).
// Public pages come from the live site, CMS screens from a local copy with sample data.
import mk_Hero from '@/assets/ProjectDetail/07/Beranda.webp';
import mk_Menu from '@/assets/ProjectDetail/07/Menu.webp';
import mk_Paket from '@/assets/ProjectDetail/07/PaketKemitraan.webp';
import mk_ROI from '@/assets/ProjectDetail/07/KalkulatorROI.webp';
import mk_Detail from '@/assets/ProjectDetail/07/DetailPaket.webp';
import mk_CmsHome from '@/assets/ProjectDetail/07/CmsBeranda.webp';
import mk_CmsLeads from '@/assets/ProjectDetail/07/CmsLeads.webp';
import mk_mHero from '@/assets/ProjectDetail/07/Mobile/Beranda.webp';
import mk_mMenu from '@/assets/ProjectDetail/07/Mobile/Menu.webp';
import mk_mROI from '@/assets/ProjectDetail/07/Mobile/KalkulatorROI.webp';
import mk_mDetail from '@/assets/ProjectDetail/07/Mobile/DetailPaket.webp';
import mk_mForm from '@/assets/ProjectDetail/07/Mobile/FormMitra.webp';
import mk_mLeads from '@/assets/ProjectDetail/07/Mobile/CmsLeads.webp';

// Shown in this order in the explorer.
export const projects = [
  // Listed before they are written: an empty project opens NotFoundFile.
  { slug: 'eiger', empty: true },
  { slug: 'trackit', empty: true },
  {
    slug: 'matchako-landing-page',
    title: 'MatchaKo Indonesia',
    year: '2026',
    type: 'Full-Stack',
    lede: 'The website and CMS for MatchaKo Indonesia, a matcha drink franchise. Future partners compare packages, estimate their return, and reach the team on WhatsApp, while the team manages the content and leads behind it.',
    heroImage: mk_Hero,
    link: 'https://matchakoofficial.com',
    myRole: 'Full-Stack Developer',
    timeline: '2026 - Now',
    techStack: 'Astro, Laravel, Nuxt, PostgreSQL, Tailwind CSS, Cloudflare',
    challenge:
      'How might we help someone decide whether a MatchaKo franchise fits their budget before they talk to anyone, and let the team update the site without waiting for a developer?',
    context:
      'It started as a landing page. The current version is a full rebuild that adds everything behind it: an Astro website, a Laravel API, and a Nuxt CMS in one codebase.',
    discovery: [
      '<strong>Cost comes first:</strong> each package has its own page with the price and what is included, next to an ROI calculator that takes the visitor\u2019s own numbers.',
      '<strong>Content changes often:</strong> menu, packages, news, events, FAQ, and even the order of the homepage sections are edited in the CMS.',
      '<strong>Editors need to see it first:</strong> drafts open in a live preview at desktop, tablet, and phone sizes before anything is published.',
      '<strong>Leads need a next step:</strong> the partner form continues to WhatsApp, and the team tracks each lead by follow-up status or exports the list to CSV.',
      '<strong>Speed is part of the pitch:</strong> the production build scored 100 for Lighthouse performance on mobile and desktop in December 2026 lab tests.',
    ],
    summary:
      'The new MatchaKo site is live. Visitors go from the menu to a package, an ROI estimate, and a WhatsApp chat in one place, and the CMS gives the team one place for content and leads.',
    gallery: [
      { src: mk_Menu, caption: 'menu' },
      { src: mk_Paket, caption: 'franchise packages' },
      { src: mk_ROI, caption: 'ROI calculator' },
      { src: mk_Detail, caption: 'package detail' },
      { src: mk_CmsHome, caption: 'CMS homepage editor' },
      { src: mk_CmsLeads, caption: 'CMS leads, sample data' },
      { src: mk_mHero, caption: 'mobile home' },
      { src: mk_mMenu, caption: 'mobile menu' },
      { src: mk_mROI, caption: 'mobile calculator' },
      { src: mk_mDetail, caption: 'mobile package' },
      { src: mk_mForm, caption: 'mobile partner form' },
      { src: mk_mLeads, caption: 'mobile CMS, sample data' },
    ],
  },
  {
    slug: 'spacerent-btp',
    title: 'SpaceRent BTP',
    year: '2026',
    type: 'Full-Stack',
    lede: 'A room rental platform for Bandung Techno Park. Renters browse rooms, check the calendar, and send a booking without creating an account, while admins and officers run everything behind it.',
    heroImage: sr_Hero,
    link: 'https://spacerentbtp.com',
    myRole: 'Full-Stack Developer',
    timeline: '2024 - Now',
    techStack: 'Laravel, Nuxt, PostgreSQL, Laravel Reverb, Tailwind CSS, Docker, Cloudflare',
    challenge:
      'How might we let anyone book a room at Bandung Techno Park in a few steps, without an account, while making sure the same slot is never booked twice and staff can follow every request from start to finish?',
    context:
      'It started in 2024 as a reservation system for BTP and was rebuilt mobile-first in 2025. The current version replaces both: one codebase with a Laravel API and a Nuxt frontend.',
    discovery: [
      '<strong>Slots are contested:</strong> a chosen slot is held for 15 minutes and the booking is saved in one step, so two people can\u2019t take the same room.',
      '<strong>Accounts get in the way:</strong> renters book without signing up and follow their request with a tracking code.',
      '<strong>Requests change:</strong> approval, rejection, cancellation, rescheduling, and completion each follow a defined path.',
      '<strong>Staff access matters:</strong> admins and officers sign in with two steps, using an email code or an authenticator app.',
      '<strong>Operations need a record:</strong> occupancy reports, CSV export, invoices, and an audit log in one place.',
    ],
    summary:
      'SpaceRent BTP is live. Renters get a four-step booking form and a status page, and staff get approvals, room management, and occupancy reports in the same system. It is still in active development, with automated checks on every pull request.',
    gallery: [
      { src: sr_Rooms, caption: 'room catalog' },
      { src: sr_Detail, caption: 'room detail' },
      { src: sr_Form, caption: 'four-step booking form' },
      { src: sr_Status, caption: 'request status check' },
      { src: sr_mDashboard, caption: 'mobile dashboard' },
      { src: sr_mCalendar, caption: 'mobile calendar' },
      { src: sr_mRooms, caption: 'mobile catalog' },
      { src: sr_mDetail, caption: 'mobile detail' },
      { src: sr_mForm, caption: 'mobile form' },
      { src: sr_mStatus, caption: 'mobile status' },
    ],
  },
];
