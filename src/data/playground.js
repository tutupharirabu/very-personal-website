// Tandurasa. Screens come from the live site, with its own sample flowers.
import td_Hero from '@/assets/ProjectDetail/08/Beranda.webp';
import td_Garden from '@/assets/ProjectDetail/08/Kebun.webp';
import td_Cross from '@/assets/ProjectDetail/08/Silang.webp';
import td_Bouquet from '@/assets/ProjectDetail/08/Buket.webp';
import td_mHome from '@/assets/ProjectDetail/08/Mobile/Beranda.webp';
import td_mShared from '@/assets/ProjectDetail/08/Mobile/Taman.webp';
import td_mGarden from '@/assets/ProjectDetail/08/Mobile/Kebun.webp';
import td_mDetail from '@/assets/ProjectDetail/08/Mobile/DetailBunga.webp';
import td_mCross from '@/assets/ProjectDetail/08/Mobile/Silang.webp';
import td_mBouquet from '@/assets/ProjectDetail/08/Mobile/Buket.webp';

// Stellar Express. Only stops with NASA photos: many others in the archive are copyrighted.
import st_Hero from '@/assets/ProjectDetail/09/Perjalanan.webp';
import st_Start from '@/assets/ProjectDetail/09/Berangkat.webp';
import st_Detail from '@/assets/ProjectDetail/09/Detail.webp';
import st_Share from '@/assets/ProjectDetail/09/Bagikan.webp';
import st_mStart from '@/assets/ProjectDetail/09/Mobile/Berangkat.webp';
import st_mSaturn from '@/assets/ProjectDetail/09/Mobile/Saturnus.webp';
import st_mPillars from '@/assets/ProjectDetail/09/Mobile/Pilar.webp';
import st_mDetail from '@/assets/ProjectDetail/09/Mobile/Detail.webp';
import st_mMars from '@/assets/ProjectDetail/09/Mobile/Mars.webp';
import st_mMenu from '@/assets/ProjectDetail/09/Mobile/Menu.webp';

// Shown in this order in the explorer's playground/ folder.
export const playground = [
  {
    slug: 'tandurasa',
    title: 'Tandurasa',
    year: '2026',
    type: 'Playground',
    lede: 'A shared flower garden in the browser. Take a photo of a flower you pass on the street, and it grows into a 3D flower in crayon strokes that you can turn around.',
    context:
      'Plant what you find, cross two flowers to see what comes out, then arrange them into a bouquet with a card for someone. The app is in Indonesian.',
    heroImage: td_Hero,
    link: 'https://tandurasa.irfanzharauri.com',
    repo: 'https://github.com/tutupharirabu/tandurasa',
    techStack: 'SvelteKit, WebGL2, Cloudflare Workers, D1',
    howItWorks: [
      '<strong>Your photo sets the colors:</strong> you pick the closest shape, and the petals take their colors from the photo.',
      '<strong>Crossing is a gamble:</strong> two flowers melt into one of 65 real species, five of them very rare. Both parents are gone, whatever comes out.',
      '<strong>No account needed:</strong> the garden lives in the browser, and a garden code opens it on another device.',
      '<strong>No 3D library:</strong> every flower is drawn with plain WebGL2.',
    ],
    gallery: [
      { src: td_Garden, caption: 'my garden' },
      { src: td_Cross, caption: 'crossing two flowers' },
      { src: td_Bouquet, caption: 'arranging a bouquet' },
      { src: td_mHome, caption: 'mobile home' },
      { src: td_mShared, caption: 'mobile shared garden' },
      { src: td_mGarden, caption: 'mobile garden' },
      { src: td_mDetail, caption: 'mobile flower' },
      { src: td_mCross, caption: 'mobile crossing' },
      { src: td_mBouquet, caption: 'mobile bouquet' },
    ],
  },
  {
    slug: 'stellar-express',
    title: 'Stellar Express',
    year: '2026',
    type: 'Playground',
    lede: 'A night train through your birthdays. Enter a date of birth, and each carriage window shows the astronomy photo NASA published on that birthday.',
    context:
      'The photos come from Astronomy Picture of the Day, an archive that goes back to 16 June 1995. You can\u2019t choose what you get, and that is the fun part. The site is in Indonesian and English.',
    heroImage: st_Hero,
    link: 'https://stellarexpress.irfanzharauri.com/en/',
    repo: 'https://github.com/tutupharirabu/stellar-express',
    techStack: 'Astro, Three.js, TypeScript',
    howItWorks: [
      '<strong>One birthday, one window:</strong> scroll or pick a year and the train rolls there. Open a window for the full photo and its story.',
      '<strong>A link makes a gift:</strong> send one with a friend\u2019s birthday, and the train leaves as soon as they open it.',
      '<strong>No backend:</strong> the site is static, and the browser loads the photos from NASA.',
      '<strong>A calmer ride:</strong> with reduced motion on, the train becomes a quiet list of photos.',
    ],
    gallery: [
      { src: st_Start, caption: 'first stop' },
      { src: st_Detail, caption: 'photo details' },
      { src: st_Share, caption: 'sharing a ride' },
      { src: st_mStart, caption: 'mobile first stop' },
      { src: st_mSaturn, caption: 'mobile, age 2' },
      { src: st_mPillars, caption: 'mobile, age 20' },
      { src: st_mDetail, caption: 'mobile details' },
      { src: st_mMars, caption: 'mobile Mars stop' },
      { src: st_mMenu, caption: 'mobile menu' },
    ],
  },
];
