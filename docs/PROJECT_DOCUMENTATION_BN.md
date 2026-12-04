# প্রজেক্ট ডকুমেন্টেশন (Bangla)

এই ফাইলটি `E:\P\portfolio`-তে অবস্থিত Angular 21 পোর্টফোলিওর বর্তমান ও চূড়ান্ত অবস্থার উপর ভিত্তি করে লেখা হয়েছে। এখানে কোনো 3D ক্যারেক্টার বা Three.js ইমপ্লিমেন্টেশন নেই। Hero-তে এখন একটি **স্ট্যাটিক প্রোফাইল ছবি** ব্যবহার করা হয়।

---

## 1. প্রজেক্টের পরিচিতি ও উদ্দেশ্য

এটি **Talha Jubayer**-এর ব্যক্তিগত ডেভেলপার পোর্টফোলিও। ট্যাগলাইন: **“Turning Ideas Into Digital Solutions.”** প্রজেক্টের উদ্দেশ্য হলো—�সপিট্যালিটি থেকে সফটওয়্যার ডেভেলপমেন্টে রূপান্তর, দক্ষতা, প্রকল্প ও যোগাযোগের তথ্য একটি প্রিমিয়াম, এক্সেসিবল ও দ্রুত ওয়েবসাইটে উপস্থাপন করা।

frontend-only অ্যাপ্লিকেশন; কোনো backend, SSR বা database নেই।

---

## 2. Technology Stack

| ধরন | প্রযুক্তি |
|---|---|
| Framework | Angular 21 (standalone components) |
| Language | TypeScript (strict mode) |
| Styling | SCSS + CSS custom properties |
| Router | Angular Router (lazy routes) |
| State | Angular signals |
| Animation | GSAP 3 + ScrollTrigger |
| Icons | inline SVG components |
| Testing | Vitest (Angular unit-test builder) + jsdom |
| Build tool | `@angular/build` |
| Runtime dependencies | `@angular/common`, `@angular/compiler`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/router`, `gsap`, `rxjs`, `tslib` |
| Dev dependencies | `@angular/build`, `@angular/cli`, `@angular/compiler-cli`, `jsdom`, `prettier`, `typescript`, `vitest` |

`three`, `@types/three`, GLTFLoader, AnimationMixer, Blender বা WebGL-ভিত্তিক কোনো লাইব্রেরি এখন ব্যবহার হয় **না**।

---

## 3. Project Architecture

```text
E:\P\portfolio\
├─ src\
│  ├─ app\
│  │  ├─ app.ts / app.html / app.scss / app.spec.ts   # Root shell
│  │  ├─ app.config.ts                                # bootstrap providers
│  │  ├─ app.routes.ts                                # routes
│  │  ├─ core\
│  │  │  ├─ models\                                   # typed interfaces
│  │  │  ├─ services\                                 # shared services
│  │  │  └─ utils\motion.ts                           # reduced-motion / pointer helpers
│  │  ├─ data\                                        # centralized content
│  │  ├─ features\
│  │  │  ├─ home\                                     # 13 sections
│  │  │  ├─ case-study\                               # /work/:slug page
│  │  │  └─ shell\                                    # header + footer
│  │  └─ shared\
│  │     ├─ directives\                               # reveal, magnetic
│  │     └─ ui\                                       # reusable UI components
│  ├─ styles\                                         # SCSS partials
│  ├─ styles.scss                                     # global stylesheet
│  ├─ index.html
│  └─ main.ts
├─ public\
│  ├─ images\profile\                                 # profile photo location
│  ├─ favicon.svg / favicon.ico / favicon-32.png
│  ├─ _redirects                                      # SPA fallback
│  └─ _headers                                        # security headers
├─ docs\
│  ├─ PROJECT_DOCUMENTATION_BN.md                     # this file
│  └─ deployment-guide.md
├─ angular.json
├─ package.json / package-lock.json
└─ tsconfig*.json
```

###Folder-এর দায়িত্ব

- `core/models/` — Profile, Experience, Project, Skill, Principle ইত্যাদির TypeScript interface।
- `core/services/` — `AnchorScrollService`, `HeroMotion`, `ViewportObserverService`।
- `data/` — সব content এক জায়গায়; কম্পোনেন্টে টেক্সট হার্ডকোড করা হয় না।
- `features/home/sections/` — প্রতিটি পোর্টফোলিও section একক standalone component।
- `features/case-study/` — lazy-loaded case-study detail page।
- `shared/ui/` — `SectionHeading`, `SocialIcon`, `SkillIcon`, `ProjectVisual`, `ProfilePhoto`, `CustomCursor`।
- `shared/directives/` — `Reveal` (IntersectionObserver) এবং `Magnetic` hover interaction।

---

## 4. Application Entry Points

- `src/main.ts` — `bootstrapApplication(App, appConfig)` চালায়।
- `src/app/app.ts` — root component; header, router outlet, footer ও custom cursor দেখায়।
- `src/app/app.html`:
  ```html
  <a class="skip-link" href="#main-content">Skip to content</a>
  <app-header />
  <router-outlet />
  <app-footer />
  <app-custom-cursor />
  ```
- `src/app/app.config.ts` — `provideRouter(routes, withInMemoryScrolling({...}))` এবং browser error listeners।
- `src/app/app.routes.ts`:
  - `''` → lazy `Home`
  - `'work/:slug'` → lazy `CaseStudy`
  - `'**'` → redirect to `''`
- `src/styles.scss` — global SCSS partials import করে।

---

## 5. Design System

 design tokens `src/styles/_tokens.scss`-এ আছে:

- **Colors:** `--ink-*`, `--champagne-*`, `--paper-*`, semantic `--surface`, `--text-primary`, `--accent` ইত্যাদি।
- **Dark theme:** default cinematic dark।
- **Light theme:** `.theme--light` class দিয়ে ওভাররাইট।
- **Typography:** `--font-display`, `--font-body`, `--fs-*` টোকেন; fallback font stack।
- **Spacing:** `--space-3xs` … `--space-3xl`।
- **Radii / shadows:** `--radius-*`, `--shadow-*`।
- **Motion:** `--duration-*`, `--ease-out`, `--ease-in-out`।

Breakpoint mixin `src/styles/_mixins.scss`-এ আছে: `sm 36rem`, `md 48rem`, `lg 64rem`, `xl 80rem`।

---

## 6. All Portfolio Sections

`src/app/features/home/home.html`-এ ১৩টি section মাউন্ট করা আছে:

1. `hero` — Hello / introduction
2. `about` — About me
3. `journey` — Career journey
4. `skills` — Engineering arsenal
5. `work` — Featured projects
6. `case-studies` — Case study preview
7. `philosophy` — Development philosophy
8. `experience` — Experience & education
9. `leadership` — Leadership & communication
10. `achievements` — Achievements
11. `beyond-coding` — Beyond coding
12. `exploring` — Currently exploring
13. `contact` — Contact

Footer `app.html`-এ router outlet-এর বাইরে থাকে।

---

## 7. Hero Section

ফাইল: `src/app/features/home/sections/hero/`

- নাম: Talha Jubayer
- role: Software Developer | Full-Stack Development
- ট্যাগলাইন: Turning Ideas Into Digital Solutions.
- short introduction: `profile.introduction`
- status: “In training — IsDB-BISEW IT Scholarship Programme”
- CTA: **Explore My Work** (#work), **Contact Me** (#contact)
- social links: GitHub ও LinkedIn
- ডান পাশে: `app-profile-photo` — সম্পূর্ণ স্ট্যাটিক ছবি।

GSAP hero parallax `core/services/hero-motion.service.ts`-এ আছে; হিরো ভিউপোর্টে না থাকলে animation pause করা হয়।

---

## 8. Profile & Personal Information

- Model: `src/app/core/models/profile.model.ts`
- Data: `src/app/data/profile.data.ts`

এখানে name, role, tagline, email, languages, introduction, story, about narrative, strengths, social links এবং profile photo-এর path/alt আছে।

নতুন তথ্য বদলাতে হলে কম্পোনেন্ট না খুলে শুধু `profile.data.ts` edit করুন।

---

## 9. Experience, Education & Leadership

- `src/app/data/experience.data.ts`
  - Radisson Blu Chattogram Bay View — Feb 2024 – Jan 2026
  - Pan Pacific Sonargaon Dhaka — Sep 2021 – Aug 2022
  - Tourism Society of DIIT — Feb 2023 – Jan 2024
  - BBA, Tourism & Hospitality Management, 2023 — **institution name null (অযাচাইকৃত)**
  - IsDB-BISEW IT Scholarship Programme — status `in-progress`
- `src/app/data/leadership.data.ts` — Tourism Society of DIIT-এর ভূমিকা ও দক্ষতা।
- `src/app/data/journey.data.ts` — experience data থেকে timeline তৈরি করে।

---

## 10. Skills & Projects

- `src/app/data/skills.data.ts` — Frontend, Backend, Database, Mobile Development, Tools and Practices।
- `src/app/core/models/profile.model.ts` — `SkillGroup`, `Skill` interface।
- `src/app/data/projects.data.ts` — TRAVIXA, SMS, EMS, JavaScript Logic Projects, Prothom Alo recreation, E-commerce landing recreation।
- `src/app/shared/ui/project-visual/project-visual.ts` — কোনো stock image ছাড়াই abstract CSS/SVG প্রিভিউ।

সব project link verified GitHub repo থেকে।

---

## 11. Case Study System

- Route: `/work/:slug`
- Component: `src/app/features/case-study/case-study.ts`
- Data: `src/app/data/projects.data.ts`
- `slug` দিয়ে project খোঁজা হয়।ไม่พบ проект হলে “Case study not found” state দেখানো হয়।
- Hero/project cards থেকে `/work/travixa` লিংক করা আছে।
- Router + `AnchorScrollService` fragment scroll সামলায়।

---

## 12. Animation & Interaction

- `core/services/hero-motion.service.ts` — GSAP + ScrollTrigger hero scrub (pin नেই)।
- `shared/directives/reveal/reveal.ts` — `ViewportObserverService` দিয়ে scroll reveal; JS না চাললে contenthidden হয় না।
- `shared/directives/magnetic/magnetic.ts` — desktop pointer-এ সামান্য magnetic movement; touch/reduced motion-এ বন্ধ।
- `shared/ui/custom-cursor/` — fine pointer-এই active; native cursor টিকে থাকে inputs এ।
- `.btn`, `.projects__card` — hover/focus/active states।
- সব animation `prefers-reduced-motion` মেনে চলে।

---

## 13. Responsive Design

`_mixins.scss`-এর `up()/down()` mixin ব্যবহার করে grid/flex layout বদলায়:

- mobile: single column, ছোট typography, profile photo 3/4 aspect ratio
- tablet: two-column cards
- desktop: cinematic split hero, 3-column grids

`overflow-x: clip` দিয়ে horizontal overflow রোধ করা হয়।

---

## 14. Contact System

ফাইল: `src/app/features/home/sections/contact/`

- Email CTA `mailto:talhaj2027@gmail.com`
- Social links: GitHub, LinkedIn, Facebook, X, WhatsApp (`https://WA.me/8801840828410`)
- Copy email button `navigator.clipboard` ব্যবহার করে; সফল/ব্যর্থ দুই অবস্থাতেই `role="status"` feedback দেখানো হয়।
- কোনো fake form বা backend submission নেই।

---

## 15. SEO & Metadata

`src/index.html`-এ আছে:

- `<html lang="en">`
- title, meta description
- Open Graph title/description/type
- Twitter card summary metadata
- theme color
- favicon references

canonical URL দেওয়া হয়নি কারণ production domain এখনো কনফিগার করা হয়নি।

---

## 16. Favicon Management

ফাইল:

- `public/favicon.svg` — primary SVG TJ monogram
- `public/favicon.ico` — 32×32 fallback ICO
- `public/favicon-32.png` — PNG fallback

`src/index.html`-এ তিনটির reference আছে। Angular favicon লোগো বাদ দেওয়া হয়েছে।

বদলাতে হলে শুধু এই তিনটি ফাইল replace করুন; কোনো TS code edit লাগবে না।

---

## 17. Profile Photo Management

বর্তমান ছবি: `public/images/profile/talha-profile.jpg` — আপনার দেওয়া আসল professional portrait, JPEG ফরম্যাট, মাত্রা **1106 × 1422 px** (অনুপাত 553:711)। ফাইলের আকার ~175 KB; কোনো crop বা পুনরায় লেখা হয়নি—মূল ছবি অটুট।

কম্পোনেন্ট `src/app/shared/ui/profile-photo/` ছবিটি স্ট্যাটিকভাবে দেখায়। frame-এর aspect ratio ছবির সাথে মিল রেখে `553 / 711` রাখা হয়েছে, ফলে কোনো অপ্রয়োজনীয় crop হয় না। `object-fit: cover` এবং `object-position: center 20%` মুখের অবস্থান ঠিক রাখে।

ছবি বদলাতে হলে:

1. নতুন ফাইল `public/images/profile/`-এ রাখুন।
2. `src/app/data/profile.data.ts`-এ `photoUrl` ও `photoAlt` বদলে দিন:
   ```ts
   photoUrl: '/images/profile/talha-profile.jpg',
   photoAlt: 'Talha Jubayer in formal attire, professional profile portrait',
   ```
3. যদি অনুপাত বদলায়, `profile-photo.scss`-এ `aspect-ratio` ও `profile-photo.html`-এ `width`/`height` আপডেট করুন।
4. `npm run build` চালিয়ে দেখুন।

কোনো AI-generated বা অন্য কারো ছবি ব্যবহার করবেন না।

---

## 18. Testing & Build

```bash
npm start          # dev server, http://localhost:4200/
npm run build      # production build
npm test           # Vitest unit tests
npm audit --omit=dev
```

Current result: build passed; 2 test files, 7 tests passed; production dependency audit 0 vulnerabilities।

---

## 19. Performance & Optimization

- Home, case-study, GSAP separation সহ lazy loaded।
- Initial bundle ~271.55 kB raw / ~74.98 kB transfer (ambient, cursor redesign, scroll progress, back-to-top, active nav-এর জন্য ~20 kB বৃদ্ধি)।
- Profile photo `loading="eager"`, `decoding="async"`, width/height সহ।
- CSS transform/opacity-ভিত্তিক animation; passive listeners; rAF throttle।
- Shared IntersectionObserver; multiple observer তৈরি হয় না।
- no Three.js, GLB, heavy 3D runtime, no large model download.

---

## 20. Security & Privacy

- `.gitignore` env files, credentials (`*.pem`, `*.key`, `*.p12`, `*.pfx`), logs বাদ দেয়।
- Production assets শুধু `public/`-এ; গোপন তথ্য সেখানে রাখবেন না।
- `_headers`-এ `nosniff`, `X-Frame-Options`, `Referrer-Policy` আছে।
- External links-এ `rel="noopener noreferrer"`।
- `npm audit` 11 dev-toolchain advisories দেখায়; production dependencies clean।

---

## 21. Free Deployment Guide

বিস্তারিত: `docs/deployment-guide.md`

- **Live URL:** `https://talhaj-26.github.io/talha-jubayer-portfolio/`
- **Source repo:** `https://github.com/talhaj-26/talha-jubayer-portfolio`
- Hosting: **GitHub Pages free plan**; Vercel CLI/account authorization না থাকায় free fallback হিসেবে Pages ব্যবহার করা হয়েছে।
- Build command: `npm run build -- --base-href /talha-jubayer-portfolio/`
- Output: `dist/talha-jubayer-portfolio/browser`
- Published branch: `gh-pages`; `.github/workflows/deploy-pages.yml` `main`-এ push হলে auto-deploy করে।
- SPA fallback: `404.html` = `index.html` copy, যাতে `/work/:slug` direct refresh কাজ করে।
- HTTPS GitHub Pages দ্বারা enforced; custom domain কেনা হয়নি।

---

## 22. Environment Setup

- Node.js 20.x (local: v20.20.2)
- npm 10.8.2
- IDE: VS Code (Angular Language Service)
- Install: `npm install`
- Dev server: `npm start`
- Strict TypeScript: `tsconfig.json`-এ `strict`, `strictTemplates`, `noImplicitOverride` ইত্যাদি।

---

## 23. Common Maintenance Tasks

**নতুন project যোগ:** `src/app/data/projects.data.ts`-এ object যোগ করুন; slug unique রাখুন।

**নতুন skill:** `src/app/data/skills.data.ts`-এ group/skill যোগ করুন।

**নতুন experience:** `src/app/data/experience.data.ts`-এ entry যোগ করুন; journey data স্বয়ংক্রিয়ভাবে update হবে।

**নতুন section:** `features/home/sections/`-এ component বানিয়ে `home.ts/html`-এ import/mount করুন।

**রঙ/spacing বদল:** `src/styles/_tokens.scss` edit করুন।

**ছবি বদল:** §17 দেখুন।

---

## 24. Known Limitations

- Institution name এখনো যাচাইকৃত নয়; তাই `institution: null` রাখা হয়েছে।
- IsDB-BISEW training এখনো **in progress**; certificate claim করা হয়নি।
- Browser QA (responsive, Lighthouse, reduced-motion, copy button) এখনো manual verification বাকি; এই session-এ browser tool ছিল না।
- Production domain/configuration এখনো নেই; canonical/social URL যোগ করা যাবে না।
- Dev-toolchain npm advisories অমীমাংসিত; production runtime clean.
- কোনো 3D ক্যারেক্টার, rigged model বা animated human এখন নেই—এটি ইচ্ছাকৃত চূড়ান্ত অবস্থা।
- আপনি বর্তমানে “Open to opportunities” কিনা তা নিশ্চিত নয়—তাই availability indicator বাদ দেওয়া হয়েছে।
- ওয়েব প্রকল্পের জন্য ভেরিফায়েড screenshot পাওয়া যায়নি; সেজন্য abstract preview রাখা হয়েছে। TRAVIXA Android-এর জন্য আসল screenshot ব্যবহৃত হয়েছে (§29)।
- Browser tooling না থাকায় ambient/cursor/scroll animation-এর live visual QA এখনো manually করতে হবে।

---

## 25. Global Ambient Background

ফাইল: `src/app/shared/ui/ambient-background/`

- Canvas 2D-ভিত্তিক, lightweight ambient layer—কোনো WebGL/Three.js নেই।
- `app.html`-এ `<app-ambient-background />` সব content-এর পেছনে মাউন্ট করা আছে।
- ডেস্কটপে champagne-gold spotlight মাউসের দিকে smoothly লের্প করে; particle field হালকা ড্রিফ্ট ও pointer influence দেখায়।
- Hero (`#hero`) ও Projects (`#work`) section-এ glow শক্তি কিছু বেশি—`ViewportObserverService` (`ambient-emphasis` key) দিয়ে।
- ট্যাবলেটে particle কম; mobile/touch-এ কোনো cursor-following বা continuous loop নেই, শুধু static gradient/grid।
- `prefers-reduced-motion`-এ loop বন্ধ থাকে; content সম্পূর্ণ accessible।`
- Canvas `pointer-events: none`—click, scroll, text selection বা keyboard-এ বাধা দেয় না।

সংশ্লিষ্ট SCSS: `.theme--dark`/`.theme--light` এখন semi-transparent (`_utilities.scss`), ফলে ambient layer দৃশ্যমান কিন্তু contrast ঠিক থাকে।

---

## 26. Cursor-following Spotlight & Particle System

`ambient-background.ts`-এ:

- `pointermove` passive listener; target position store করে, ring/pointer position rAF-এ lerp করে।
- Spotlight radial gradient opacity ~0.045; emphasis section-এ ~0.085।
- Particle count: ≥1200px → 34, ≥768px → 18, নিচে 0।
- DPR cap 1.5 (fine pointer) / 1 (coarse)।
- Nearby particle-এ 170px radius-এ subtle displacement; movement calm।
- `visibilitychange`-এ loop pause/resume; `DestroyRef`-এ listeners, rAF, observers cleanup।

---

## 27. Custom Cursor States

ফাইল: `src/app/shared/ui/custom-cursor/`

- Default: visible outer ring + central dot + champagne glow; ring slightly delayed trailing করে।
- Interactive (`a`, `button`, `[data-cursor="interactive"]`): ring expand, dot shrink, color change।
- Project card-এ `data-cursor-label="VIEW PROJECT"` — শুধু ওই card-এ hover করলে label দেখায়।
- Click: ছোট `cursor-ripple` animation (260ms)।
- Inputs/textarea/contenteditable-এ cursor hidden; native caret ব্যবহৃত হয়।
- Coarse pointer বা reduced-motion-এ custom cursor একদমই active হয় না; native cursor অটুট।

---

## 28. GSAP / ScrollTrigger Animation Architecture

- `core/services/hero-motion.service.ts` — Hero parallax (scrub, no pin) + visibility pause।
- `core/services/section-motion.service.ts` — targeted `gsap.from()` groups:
  section heading, project body, skill cards, journey cards, experience entries, leadership items, contact CTA।
- Journey timeline-এ `.journey__progress` element scroll-linked `scaleY` দিয়ে অগ্রসর হয় (`.journey__timeline.html/scss`)।
- সব GSAP কোড dynamically imported; `gsap.context()` + `revert()` দিয়ে cleanup; reduced-motion-এ skip।
- কোনো content default-এ hidden নয়—GSAP load না হলেও content দেখা যায়।
- Header-এ active section indication `ViewportObserverService` (`nav-active` key) দিয়ে দেখানো হয়।

---

## 29. Project Screenshot & Asset Management

- ওয়েব প্রকল্পগুলোর জন্য repository/live demo পর্যালোচনা করা হয়েছে; নির্ভরযোগ্য screenshot asset পাওয়া যায়নি এবং browser capture tooling ছিল না। তাই কোনো fake dashboard বা অন্যের design নিজের project হিসেবে দেখানো হয়নি।
- `app-project-visual` abstract preview হিসেবে আছে; browser-window frame-এ মোড়া, যার header-এ **real** hostname দেখানো হয় (`sourceLabel()` in `projects.ts`)।
- TRAVIXA Android App-এর জন্য `screenshots/home_final_audit.png` — repositories আসল screenshot—ডাউনলোড করে 540px-এ resize করে `public/images/projects/travixa-android-home.jpg`-এ রাখা হয়েছে। Card-এ device mockup-এর ভেতরে দেখানো হয় এবং “Real app screenshot” লেবেল থাকে।
- TRAVIXA card-এ “Major project” flag আছে; কোনো fabricate metrics নেই। Android card-এ live demo নেই—শুধু GitHub source link।

---

## 30. Image Attribution & Licensing

বিস্তারিত: `docs/ASSET_ATTRIBUTION.md`

- Profile photograph: আপনি সরবরাহ করেছেন; `public/images/profile/talha-profile.jpg`; কোনো external source নেই।
- CV PDF: আপনি সরবরাহ করেছেন; `public/files/Talha-Jubayer-CV.pdf`; byte-for-byte কপি; SHA-256 docs/ASSET_ATTRIBUTION.md-এ আছে।
- TRAVIXA Android screenshot: আপনার own public repo থেকে; `public/images/projects/travixa-android-home.jpg`; শুধু web-এর জন্য resize।
- Favicon: locally generated TJ glyph; কোনো তৃতীয়-পক্ষ আইকন নেই।

---

## 31. Reduced-motion & Mobile Behavior

- Ambient: mobile/touch-এ শুধু static gradient; particle loop নেই।
- Custom cursor: coarse pointer/reduced motion-এ disabled।
- GSAP: reduced motion-এ activate হয় না; journey progress static full দেখায়।
- Scroll progress/back-to-top: state change-এই updates; continuous animation нেই।
- Mobile nav: Escape-এ close, focus toggle-এ ফেরত, opening sample body scroll lock (≤64rem)।

---

## 32. Performance & Cleanup

- Ambient canvas DPR-limited, rAF শুধু প্রয়োজনে, hidden tab-এ pause।
- Cursor rAF শুধু pointer movement-এ; title lag-এ stop।
- Scroll progress/back-to-top passive listeners + rAF throttle।
- সব নতুন component `DestroyRef`/`afterNextRender` ব্যবহার করে cleanup করে।
- কোনো নতুন dependency যোগ করা হয়নি; GSAP আগের মতোই lazy।

---

## 33. Animation Intensity কীভাবে বদলাবেন

- Ambient glow শক্তি: `ambient-background.ts`-এ `strength`/`emphasis` মান বদলান।
- Particle সংখ্যা: `createParticles()`-এ count বদলান।
- Cursor size/glow: `custom-cursor.scss`-এ `__ring`, `__dot` rules edit করুন।
- Section animation duration/stagger: `section-motion.service.ts`-এ `duration`/`stagger` বদলান।
- সবসময় reduced-motion path অক্ষুণ্ণ রাখুন; কোনো effect শুধু hover-নির্ভর করবেন না।

---

## 34. CV PDF & View CV

- আপনার সরবরাহ করা PDF: `C:\Users\USER\OneDrive\Desktop\CV of TALHA JUBAYER.pdf` → `public/files/Talha-Jubayer-CV.pdf` (byte-for-byte, 109,921 bytes)।
- SHA-256: `0A79BFB054B29F8E1308D3FB172B27323527BB6616D67E9913ABBDC1B363` (কপির পর আবার যাচাই করা হয়েছে)।
- Hero-তে **View CV** CTA: `href="/files/Talha-Jubayer-CV.pdf"`, `target="_blank"`, `rel="noopener noreferrer"`; **`download` attribute নেই**—browser-এর built-in PDF viewer-এ নতুন tab-এ খোলে।
- Production build-এ `dist/talha-jubayer-portfolio/browser/files/Talha-Jubayer-CV.pdf` উপস্থিত।

---

## 35. TRAVIXA Android App — সপ্তম প্রকল্প

- Repository: `https://github.com/talhaj-26/travixa-android` (HTTP 200 যাচাই)।
- Title: **TRAVIXA Android App**; category `mobile-application`; existing TRAVIXA web platform থেকে আলাদা রাখা হয়েছে।
- README/source-ভিত্তিক তথ্য: native Java/XML Android app; Spring Boot backend; Firestore catalog fallback + Room cache; 25 destinations, 135 accommodations, 675 rooms; booking, simulated payment, PDF invoice; 60 unit tests reported।
- কোনো public live demo নেই; card-এ শুধু GitHub source link।
- আসল screenshot: `public/images/projects/travixa-android-home.jpg` (repo-র `home_final_audit.png` থেকে web-optimised)।
- এখন মোট **7** project card।

---

## 36. 3D Reference Removal

- “Advanced front-end interactions and 3D web” বাদ দিয়ে **“Advanced Frontend Interactions & Motion Design”** যোগ করা হয়েছে (`src/app/data/interests.data.ts`)।
- কোনো 3D character, avatar, GLB, WebGL, Three.js বা rigged model নেই; grep যাচাইও করা হয়েছে।

---

## 37. Browser QA & Lighthouse (সৎ status)

| QA item | Status | Notes |
|---|---|---|
| Desktop 1440/1280 layout | **PASS** | Browser iframe emulation: 0 overflow, 7 cards, Android screenshot + profile photo loaded. True full-window screenshot at those exact widths not possible with available tooling |
| Mobile 360/390 layout | **PASS** | 0 overflow, 7 cards, mobile toggle visible, CV CTA present, photo loaded (1106px source) |
| Tablet 768/820/1024 | **PASS** | Same DOM/layout checks; 0 overflow, 7 cards |
| Hero/profile photograph visual | **FIXED** | Screenshot initially revealed broken body-text glyphs from the font stack; changed `--font-body` to `Arial, Helvetica, 'Segoe UI', sans-serif`. Retested screenshot: text, portrait, CTAs all render correctly |
| Ambient canvas | **PASS** | Canvas renders subtle non-zero gold pixels; no console errors. Exact pointer-centroid follow was not pixel-tracked |
| Custom cursor hover/ripple/label | **FIXED** | Browser found `target?.closest is not a function` on window-target pointer events; guarded with `instanceof Element`. Retested: `VIEW PROJECT` label, interactive ring, click ripple and trailing ring all work |
| GSAP/ScrollTrigger scroll QA | **PASS** | Scrolling revealed 7/7 project cards, journey progress scaled, scroll progress reached 0.999998 at page bottom, no hidden section |
| Mobile nav/scroll controls | **PASS** | Open/close, Escape, focus return to toggle, body scroll lock, anchor scroll to `#about`, Back-to-Top return to scrollY 0 |
| Browser console errors | **FIXED** | Two genuine cursor errors found and fixed; final console: no errors, no failed requests |
| Lighthouse | **PASS** | Accessibility 1.00, Best Practices 1.00, SEO 1.00, no failures (final retest). An earlier audit at a partially loaded page reported transient landmark/skip-link failures; retest clean |
| Lighthouse Performance / LCP / CLS / INP | **NOT TESTED** | The available Lighthouse tool does not run a performance benchmark. Chrome trace recorded 3 long tasks (~435 ms blocking); no LCP/CLS/INP values were produced |
| Reduced-motion live behavior | **NOT TESTED** | Guards implemented in code; media emulation unavailable |

---

## 38. Live Demo & Link Availability (HTTP check)

| Link | HTTP result | Status |
|---|---:|---|
| `travixa-travelyou.vercel.app` | 200 | PASS (SPA shell served; rendered UI manually check করুন) |
| `sms-student-gamma.vercel.app` | 404 | **FIXED** — `liveDemo` null করা হয়েছে; card-এ dead link দেখানো হয় না |
| `ems-employemanagement.vercel.app` | 404 | **FIXED** — `liveDemo` null করা হয়েছে |
| `prothomalo-web-page.vercel.app` | 200 | PASS (HTTP) |
| `bootstrap-e-commerce-landing-web-pa.vercel.app` | 200 | PASS (HTTP) |
| TRAVIXA GitHub | 200 | PASS |
| travixa_backend GitHub | 200 | PASS |
| travixa-android GitHub | 200 | PASS |
| SMS / EMS / JS / Prothom Alo / Bootstrap GitHub | 200 | PASS |

“200” শুধু HTTP response; বাস্তব UI rendering browser ছাড়া নিশ্চিত করা যায়নি।

---

## 39. Final Production Validation

- `npm run build` — PASS; production output-এ CV PDF, Android screenshot, profile photo, `_redirects`, `_headers` আছে।
- `npm test` — PASS; 2 test files, 8 tests (Android project, 3D removal-এর integrity test সহ)।
- `npm audit --omit=dev` — PASS; 0 vulnerabilities।

GitHub publication-series final verdict: **READY**. Browser QA performed; only true full-window 1440/1280 screenshots, reduced-motion emulation and Core Web Vitals remain unverified. No commit/push/deploy performed.
