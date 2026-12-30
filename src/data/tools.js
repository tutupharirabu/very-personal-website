// Tiksara. Screens come from the Vue example in the repo, except the inspector image.
import tk_Inspector from '@/assets/ProjectDetail/10/Inspector.webp';
import tk_Dots from '@/assets/ProjectDetail/10/Dots.webp';
import tk_Corner from '@/assets/ProjectDetail/10/Corner.webp';
import tk_Picker from '@/assets/ProjectDetail/10/Picker.webp';

// pdf-gate. Screens come from the local demo server with a sample certificate.
import pg_Result from '@/assets/ProjectDetail/11/Result.webp';
import pg_Upload from '@/assets/ProjectDetail/11/Upload.webp';
import pg_Layers from '@/assets/ProjectDetail/11/Layers.webp';
import pg_Rules from '@/assets/ProjectDetail/11/Rules.webp';

// Shown in this order in the explorer's tools/ folder.
export const tools = [
  {
    slug: 'tiksara',
    title: 'Tiksara',
    year: '2026',
    type: 'Developer Tool',
    lede: 'A dev overlay for Vue 3 and Nuxt apps. It puts a numbered dot on every element whose call site overrides your design system typography, and on every nested corner that does not fit the corner it sits in.',
    context:
      'Based on Retouche by Damien Schneider. Tiksara reads the rendered Vue component tree, finds every class and style that changes the typography of a listed component, and traces it back to the call site. The overlay only runs in development and reports overrides without judging them.',
    heroImage: tk_Inspector,
    path: '~/tools/tiksara',
    repo: 'https://github.com/tutupharirabu/tiksara',
    techStack: 'Vue 3, Nuxt, Vite, TypeScript',
    howItWorks: [
      '<strong>Typography overrides:</strong> a class, style, CSS Module or named prop that changes size, line height, weight, family, tracking or color gets a dot, while spacing and width classes stay silent.',
      '<strong>Nested corners:</strong> a button or nested card whose radius does not match the corner around it is flagged with the radius that would fit.',
      '<strong>Measured diffs:</strong> click a dot for the call site, the component template, and a before and after like text-5xl 48px to text-6xl 60px, read from the browser.',
      '<strong>Picker and notes:</strong> aim at any element, write a note, and copy every note to a coding agent as markdown.',
      '<strong>Dev only:</strong> the overlay appears on localhost and never reaches a production build.',
    ],
    gallery: [
      { src: tk_Dots, caption: 'override dots on a Vue page' },
      { src: tk_Corner, caption: 'inspecting a nested button corner' },
      { src: tk_Picker, caption: 'picking an element for notes' },
    ],
  },
  {
    slug: 'pdf-gate',
    title: 'pdf-gate',
    year: '2026',
    type: 'Developer Tool',
    lede: 'A dual-layer PDF validator for Indonesian formal documents. It checks the content against a document schema and verifies the digital signature, all locally without network access.',
    context:
      'Eight built-in schemas cover diplomas, transcripts, certificates, ID cards, family cards, birth certificates, driving licenses, and passports. Custom schemas can be registered, and a template PDF can generate one automatically. It runs as a CLI and as a JavaScript API.',
    heroImage: pg_Result,
    path: '~/tools/pdf-gate',
    repo: 'https://github.com/tutupharirabu/pdf-gate',
    techStack: 'Node.js, pdfjs-dist, Tesseract.js',
    howItWorks: [
      '<strong>Layer 1 checks the content:</strong> it finds the document type, checks word count and spatial layout, then matches the fields a schema requires.',
      '<strong>Layer 2 verifies the signature:</strong> PKCS#7 digital signatures are checked for issuer, validity window, and document integrity.',
      '<strong>Eight schemas built in:</strong> ijazah, transkrip, sertifikat, KTP, KK, akte kelahiran, SIM, and paspor, with custom schemas in JSON, JavaScript, or the API.',
      '<strong>Scanned PDFs still work:</strong> when a PDF has no extractable text, OCR runs locally with Indonesian and English models.',
      '<strong>Zero trust:</strong> no network calls, input sanitization, regex timeouts, and buffer zeroing after validation.',
    ],
    gallery: [
      { src: pg_Upload, caption: 'validating a PDF in the demo' },
      { src: pg_Layers, caption: 'content check and signature layers' },
      { src: pg_Rules, caption: 'field rules for the certificate schema' },
    ],
  },
];
