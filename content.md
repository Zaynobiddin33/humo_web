# HUMOPEDIA WEBSITE — CLAUDE CODE BUILD PROMPT


## 0. READ THIS FIRST (META-INSTRUCTIONS FOR CLAUDE CODE)

You are building the official marketing website for **Humopedia** — a gamified STEM EdTech platform from Uzbekistan. This is not a generic SaaS site. This site has **three audiences, weighted equally**, and one universal action.

### 0.1 The three audiences (equal weight)

1. **Students** (14–22, Uzbek) — they download the app
2. **Parents & teachers** — they trust it and let students use it
3. **Investors / Hult judges / journalists / government officials** — they take Humopedia seriously as a company and a national project

Every page must serve all three without alienating any. Concretely: if a section reads as "investor-pitch deck" only, soften it with a student-facing line. If a section reads as "kid app" only, add a credibility marker for adults. Tonal balance is the discipline.

### 0.2 The one universal action: **Download Android app**

Every page has the same primary CTA: **"Download for Android"** linking to the Google Play Store listing. No A/B variants. No "join Telegram" as primary anywhere. Telegram, email signup, and contact forms exist as **secondary** CTAs only. The site is a download funnel.

Investor and parent pages still funnel to Download — because seeing the app in their hand is the highest-trust act of evaluation either group can perform. Investors who don't open the product before the meeting are not real investors. Parents who don't try it before approving are not engaged parents. Download = qualification.

### 0.3 Why this matters

Mixed-audience landing pages fail by trying to satisfy everyone with hedged copy. We do the opposite: **sharp content for each audience in its own section, ruthless tonal consistency across all sections.** Read like a confident scholar, not a panicked marketer.

### 0.4 Hard requirements before you write a single line of code

- Read this entire file end-to-end before generating anything.
- Confirm the tech stack with Boss (Section 8) before scaffolding.
- Trilingual is non-negotiable: **English / Uzbek (Latin script) / Russian.** Build with i18n from day one, not bolted on later.
- Mobile-first. ~70% of Uzbek traffic is mobile. If it's broken on a 360px screen, the site is broken.
- Performance budget: **Lighthouse mobile ≥ 90** on Performance, Accessibility, Best Practices, SEO.
- No lorem ipsum. No placeholder copy. Use the real copy in this document or flag it as missing.
- No fake metrics. Use only the numbers in Section 4.
- No stock-photo whitewash aesthetic. This is an Uzbek company building from Qo'qon. The visual identity must reflect that.

**Hard requirements before you write a single line of code:**

- Read this entire file end-to-end before generating anything.
- Confirm the tech stack with me before scaffolding.
- Trilingual is non-negotiable: **English / Uzbek (Latin script) / Russian.** Build with i18n from day one, not bolted on later.
- Mobile-first. ~70% of Uzbek traffic is mobile. If it's broken on a 360px screen, the site is broken.
- Performance budget: **Lighthouse mobile ≥ 90** on Performance, Accessibility, Best Practices, SEO.
- No lorem ipsum. No placeholder copy. Use the real copy in this document or flag it as missing.
- No fake metrics. Use only the numbers in Section 4.
- No stock-photo whitewash aesthetic. This is an Uzbek company building from Qo'qon. The visual identity must reflect that.

---

## 1. THE COMPANY — WHAT YOU NEED TO INTERNALIZE

### 1.1 One-line pitch
**Humopedia is the addiction layer for STEM mastery — Duolingo's engagement plus Khan Academy's depth, built on Islamic Golden Age learning principles, localized for Uzbekistan and the Turkic-Islamic sphere.**

### 1.2 The mission (use verbatim where mission is needed)

> _Humopedia builds polymaths who rediscover the spirit of the Islamic Golden Age — learning as ibadah. We combine Duolingo's addiction mechanics, Khan Academy's depth, AI personalization, and the role models of Ibn Sina, Al-Khwarizmi, and Al-Haytham, localized for our region._

### 1.3 The moat (the elevator)

No competitor combines **all** of:
1. Addiction mechanics (XP, streaks, leagues, lives, 1v1 battles, Study Halqas)
2. Khan Academy–level pedagogical depth
3. AI-personalized tutoring (HumoAI)
4. Cinematic AI-generated lesson video (Kling AI)
5. Islamic Golden Age role models (Ibn Sina, Al-Khwarizmi, Al-Haytham, Ibn al-Haytham, Al-Biruni)
6. Localized curriculum (Uzbek, region-specific)
7. Native math quiz engine (not a WebView wrapper)

The moat tagline: **"Google built the AI brain. We built the addiction layer."**

### 1.4 The team (real names — use these)

- **Murodjon Tolipov** — Founder & CEO. 18, from Qo'qon, studies at Millat Umidi University, Tashkent.
- **Zaynobiddin Shaxobiddinov** — CTO. (Also Blender/ML/design.)
- **Amirsaid Samigjanov** — Co-founder.
- **Dilafruz Sobirova** — Co-founder.

### 1.5 Brand identity

- **Mascot:** Humo (Homa) — the mythical bird of the Turkic-Persian-Islamic tradition. Symbol of fortune, knowledge, and ascension. Already designed; assets to be supplied.
- **Primary palette:**
  - `#FED00D` (Humopedia Yellow — primary)
  - `#FFC800` (deeper yellow accent)
  - `#FFDE00` (lighter yellow)
  - `#F49000` (orange accent for CTAs/warnings)
- **Neutrals:** Use a warm off-black (`#1A1A1A` or similar, NOT pure `#000`) and warm off-white (`#FFFEF7` or similar, NOT pure `#FFF`). Pure black/white kills the warmth of the yellow.
- **Typography:**
  - **Display/Headings:** Feather Bold (already in brand kit). If unavailable in fallback, use a chunky geometric sans like Recoleta Bold or Plus Jakarta Sans Black.
  - **Body:** Inter or a similar clean sans. Cyrillic + Latin Extended support required (for Uzbek and Russian).
  - **Arabic/Quranic accents:** When showing Islamic Golden Age scholar names or Arabic words, use Amiri or Scheherazade. Sparingly. As ornament, not body.
- **Tone of voice:** Confident, warm, slightly poetic. NOT corporate. NOT tech-bro. Think: a scholar from Bukhara, 1020 AD, who happens to know Tailwind.

---

## 2. SITE STRUCTURE — PAGES & ROUTING

Build these pages. Use a routing structure that supports `/[lang]/[page]` (e.g. `/uz/olympiad`, `/en/`, `/ru/about`).

### 2.1 Required pages (locked scope)

All P0 pages ship at launch. P1 pages ship within 2 weeks of launch. P2 ships when content exists.

| Route | Purpose | Priority |
|---|---|---|
| `/` | Home — primary download funnel | **P0** |
| `/mission` | The Polymath Mission, Islamic Golden Age framing | **P0** |
| `/about` | Team, story, vision, why Qo'qon | **P0** |
| `/olympiad` | Humopedia Olympiad — flagship campaign page | **P0** |
| `/contact` | Email, Telegram, partnerships, press | **P0** |
| `/legal/privacy` | Privacy policy (required for Play Store) | **P0** |
| `/legal/terms` | Terms of service | **P0** |
| `/app` | Deep dive on app features, screenshots, demo video | P1 |
| `/for-parents` | Trust/safety/results page for parents & teachers | P1 |
| `/for-investors` | Traction, moat, ask, contact | P1 |
| `/blog` | Scholar profiles, learning science, founder notes | P2 |

**Default language detection:** detect browser language → default to Uzbek if region is UZ, English if region is US/UK/global, Russian if region is RU/KZ/KG/TJ. User can override via language switcher (always visible top-right).

### 2.2 Global elements (every page)

**Header (sticky on scroll):**
- Logo (Humo bird mark + "Humopedia" wordmark) — clicks home
- Nav: **Mission · About · Olympiad · Contact** (P0 pages only at launch; add `/app`, `/for-parents`, `/for-investors` to nav once they ship in P1)
- Language switcher: `EN | UZ | RU` (current highlighted, always visible top-right)
- **Primary CTA button (always visible in header): "Download for Android"** with the small Play Store icon

**Footer:**
- Logo + one-line mission
- Nav repeat (full P0 + P1 list, even if some link to "coming soon" placeholders)
- Social: Telegram (primary, biggest), Instagram, YouTube, LinkedIn
- Contact email
- "Made in Qo'qon, Uzbekistan 🇺🇿" line — non-negotiable. The geography is part of the brand.
- Copyright + legal links (Privacy, Terms)

### 2.3 The universal CTA contract

Every page ends with the same final CTA section: **"Download for Android"** as primary, **"Notify me when iOS launches"** (email capture) as secondary. No exceptions. Investor and parent pages route to download because *trying the product is the only honest evaluation*. Telegram is footer-level only — it's a community after the install, not a substitute for the install.

---

## 3. THE HOME PAGE — SECTION-BY-SECTION SPEC

This is the single most important page on the site. Build it as a long scroll, ~8-10 sections, each with a clear purpose. Don't pile features. Each section earns its place.

### Section 1 — Hero

**Purpose:** in 3 seconds, the visitor knows what Humopedia is and feels the pull.

**Layout:** Full viewport height on desktop, ~80vh on mobile. Two-column on desktop (text left, app mockup right), stacked on mobile.

**Content:**
- **Eyebrow (small, above headline):** "BUILT IN UZBEKISTAN · INSPIRED BY THE GOLDEN AGE"
- **Headline (huge, Feather Bold):**
  - EN: _"Become a polymath. One streak at a time."_
  - UZ: _"Polimat bo'l. Har kuni bir qadam."_
  - RU: _"Стань полиматом. По одной серии в день."_
- **Subhead (1-2 lines):**
  - EN: _"Humopedia is the addiction layer for STEM mastery. Math, science, and the spirit of Ibn Sina — in your pocket."_
  - UZ: _"Humopedia — STEM bo'yicha mukammallikning qiziqarli qatlami. Matematika, fan va Ibn Sino ruhi — cho'ntagingizda."_
  - RU: _"Humopedia — это слой вовлечения для мастерства в STEM. Математика, наука и дух Ибн Сины — в твоём кармане."_
- **Primary CTA button:** "Download for Android" (Play Store icon)
- **Secondary CTA:** "Watch 60-second demo" (opens video modal)
- **Trust line under buttons:** "850+ active learners · 100+ daily · Free forever for L0–L1"
- **Right column / hero image:** App mockup on a phone, showing the math quiz UI mid-streak. Humo bird mascot peeking from behind the phone. Subtle gradient background using the yellow palette.

**Animation:** subtle. The Humo bird does a gentle wing-flap loop (Lottie or CSS). No parallax garbage. No floating particles. Restraint.

### Section 2 — The Problem (one sentence, big)

**Purpose:** name the enemy.

**Layout:** Full-width, single line, huge type.

**Content:**
- EN: _"Most students don't lack intelligence. They lack a reason to come back tomorrow."_
- UZ: _"Aksariyat o'quvchilarda aql yetishmaydi emas. Ertaga qaytib kelish uchun sabab yetishmaydi."_
- RU: _"Большинству учеников не не хватает ума. Им не хватает причины вернуться завтра."_

Below it, smaller: _"We built that reason."_ / _"Biz o'sha sababni yaratdik."_ / _"Мы создали эту причину."_

### Section 3 — The Three Pillars

**Purpose:** the differentiator, in one glance.

**Layout:** 3 columns desktop, stacked mobile. Each pillar = icon + headline + 2-line description.

**Content:**

| Pillar | EN headline | UZ | RU |
|---|---|---|---|
| 🎮 Addiction | "Engagement that competes with TikTok" | "TikTokka raqobat qiluvchi qiziqish" | "Вовлечение, конкурирующее с TikTok" |
| 🧠 Depth | "Mastery from L0 to research-level" | "L0 dan tadqiqot darajasigacha mukammallik" | "Мастерство от L0 до исследовательского уровня" |
| ☪️ Soul | "The Golden Age, reborn in your pocket" | "Oltin Davr — cho'ntagingizda qayta tug'ildi" | "Золотой век возрождается в твоём кармане" |

Description copy under each headline (write in clear, short sentences — 2 lines max).

### Section 4 — How It Works (the addiction loop)

**Purpose:** show the product without making them download yet.

**Layout:** Horizontal scroll on desktop (or stacked numbered cards), 4 steps with phone mockups for each.

**Steps:**
1. **Spark** — "Pick a subject. Take a 60-second placement quiz. We map you to your level (L0–L7)."
2. **Practice** — "Bite-sized lessons. Real interactions, not just videos. AI tutor available 24/7."
3. **Streak** — "Daily streaks, leagues, 1v1 battles, Study Halqas with friends."
4. **Mastery** — "Climb from Spark to Hakeem. Earn the right to teach others."

Each step localized in all three languages.

### Section 5 — The 7-Level Mastery System

**Purpose:** the depth proof. Show this isn't a toy app.

**Layout:** Vertical timeline or concentric ring diagram (use SVG). Each level clickable → small modal/tooltip.

**Levels (already in CLAUDE.md, use exactly):**

| Level | Name | One-liner |
|---|---|---|
| L0 | Spark | Curiosity ignited. First exposure. |
| L1 | Seedling | Fundamentals taking root. |
| L2 | Sapling | Fluency emerging. |
| L3 | Branch | Connections across topics. |
| L4 | Trunk | Structural mastery of a domain. |
| L5 | Grove | Cross-domain application. |
| L6 | Forest | Original synthesis. |
| L7 | Hakeem | Wise practitioner — teaches others. |

Translate all level names + descriptions into UZ and RU. The level NAMES stay in English globally (they're brand terms), but descriptions translate.

Add a one-liner above the diagram:
- EN: _"Not age-gated. A 40-year-old can start at Spark in Chemistry while standing at Trunk in Math."_
- UZ: _"Yoshga bog'liq emas. 40 yoshli odam Kimyodan Spark'dan boshlab, Matematikadan Trunk'da bo'lishi mumkin."_
- RU: _"Без возрастных ограничений. 40-летний может начать с Spark по химии, находясь на уровне Trunk по математике."_

### Section 6 — The Golden Age Lineage

**Purpose:** the cultural moat. The thing nobody else has.

**Layout:** Visual hero. Background: subtle Islamic geometric pattern (hexagonal or 8-point star tiling — DO NOT pull from copyrighted sources, generate clean SVG). Foreground: 4-5 scholar cards.

**Scholar cards (each):**
- Name (Latin transliteration + Arabic in Amiri font)
- Years lived
- One-line contribution
- "We teach with their spirit" tagline tying back to Humopedia

**Scholars to feature:**
- **Ibn Sina** (980–1037) — Bukhara. The Canon of Medicine. _"He systematized medicine for 600 years. We systematize STEM mastery for the next century."_
- **Al-Khwarizmi** (~780–~850) — gave us "algebra" and "algorithm." _"His algorithms run the modern world. Ours run yours."_
- **Ibn al-Haytham** (965–1040) — the father of the scientific method, optics. _"He proved sight comes from light entering the eye. We prove learning comes from doing, not watching."_
- **Al-Biruni** (973–1048) — measured the Earth's circumference at 22 years old. _"He didn't wait for permission. Neither do our students."_
- **Ulugh Beg** (1394–1449) — Samarkand. Astronomer-king. _"He built an observatory, not a palace. Priorities."_

Headline above:
- EN: _"We don't reference the Golden Age. We continue it."_
- UZ: _"Biz Oltin Davrga havola qilmaymiz. Biz uni davom ettiramiz."_
- RU: _"Мы не ссылаемся на Золотой век. Мы продолжаем его."_

### Section 7 — Traction (the proof)

**Purpose:** investor + parent credibility. Numbers, real ones.

**Layout:** 4-stat grid, big numbers, supporting line under each.

**Real numbers (do not invent):**
- **850+** Monthly Active Users
- **100+** Daily Active Users
- **1** Region (Fergana, expanding)
- **2026** Hult Prize Uzbekistan National Finalist

Optional 5th: "Featured at WIUT Tashkent — May 2026" (Hult Prize event).

**Important:** as numbers grow, this section is the easiest to update. Build it as a single config object so it's a one-line change.

### Section 8 — The Olympiad (flagship campaign)

**Purpose:** the user acquisition machine.

**Layout:** Full-width section with bold visual. Calls out the Olympiad as a separate flagship product/event.

**Content:**
- Headline: "The Humopedia Olympiad" / "Humopedia Olimpiadasi" / "Олимпиада Humopedia"
- Subhead: District-level math competition. Online qualifier in the app. Offline finals with prizes.
- 3 bullets: Online phase via app · Offline finals at top schools · Endorsed by Fergana governor's office (when confirmed — until then, soften to "in partnership with regional education authorities")
- CTA: "Join the next Olympiad" → links to `/olympiad` page

### Section 9 — What Parents & Teachers Should Know

**Purpose:** trust signal. Directly addresses the gatekeepers.

**Layout:** Split — left side bullet list, right side a quote from a parent (real, when available; placeholder until then with `[NEEDS REAL TESTIMONIAL]` flag).

**Bullets:**
- "No ads. Ever."
- "Aligned with Uzbek national curriculum (Math, Phase 1)."
- "Time limits and screen-time reports for parents."
- "Islamic values built into the experience — Salah-aware, no haram content."
- "Free forever for L0–L1. Premium plan ($X/mo) unlocks L2+."

CTA: "Read more for parents" → `/for-parents`

### Section 10 — Final CTA

**Purpose:** convert.

**Layout:** Big, simple, one button.

**Content:**
- Headline: _"Your future polymath is one streak away."_ (UZ/RU equivalents)
- Subhead: _"Free to start. No credit card. No ads."_
- Primary button: "Download for Android"
- Secondary: "Get notified when iOS launches" (email capture)

---

## 4. THE OLYMPIAD PAGE (`/olympiad`) — DETAILED SPEC

This page is the conversion engine for the user acquisition flagship. Treat it as its own mini-landing.

**Sections:**
1. **Hero** — "The Humopedia Olympiad" + countdown to next event + "Register Free" CTA
2. **What it is** — 2 phases (online qualifier in-app + offline finals), open to all Uzbek students
3. **Prizes** — list, with images when available
4. **Schedule** — registration deadline · qualifier window · finals date · venue
5. **How to qualify** — download app → complete placement quiz → take qualifier during window → top N advance
6. **FAQ** — 8-10 questions covering: cost (free), age limits, devices needed, anti-cheat, prize details, how to invite friends
7. **Past winners** — empty until first event runs, then populates
8. **Final CTA** — "Register your school" + "Register as a student"

---

## 5. THE MISSION PAGE (`/mission`) — DETAILED SPEC

**Purpose:** the soul of the company in one page. The page that converts a curious visitor into a believer. This is where the Islamic Golden Age framing breathes.

**Sections:**
1. **Hero** — "Why Humopedia exists" + a single arresting line: _"The world had a Golden Age once. We think it's overdue for another."_ (translate to UZ/RU)
2. **The thesis** — 3 paragraphs:
   - _The crisis_: students are bored, distracted, and disconnected from meaning. Education was reduced to test prep.
   - _The diagnosis_: the missing layer isn't content (Khan Academy solved that). It's *engagement married to depth, anchored in meaning*.
   - _The answer_: gamified mastery + AI tutoring + Golden Age role models = students who don't just learn, they *want* to learn.
3. **The Golden Age, in their own words** — short quote-cards from Ibn Sina, Al-Khwarizmi, Al-Biruni. (Use real translated quotes from primary sources — flag for verification before launch.)
4. **The 7 Levels** — repeat of the L0–L7 system with a paragraph on philosophy: _why concentric, not linear_; _why "Hakeem" is the destination, not "Expert"_.
5. **Our pledge** — 4-5 commitments to students/parents: _no ads · no haram content · Salah-aware · free L0–L1 forever · localized in your language_
6. **CTA** — Download for Android (primary), email capture (secondary)

---

## 6. THE ABOUT PAGE (`/about`) — DETAILED SPEC

**Purpose:** the team and the origin story. Humanizes the brand. Builds investor + journalist + parent trust simultaneously.

**Sections:**
1. **Hero** — One-line story: _"Started in Qo'qon. Built in Tashkent. For Uzbekistan first, the Turkic-Islamic world next."_
2. **The founding story** — 200–300 words. How Murodjon (then 17) saw students grinding test prep with no joy and decided to build the engagement layer that schools don't have. Authentic, specific, no startup-bro tropes. Mention Qo'qon by name. Mention Salah. Mention being 18.
3. **The founders** — card grid, photo + name + role + 2-line bio + (optional) social links:
   - **Murodjon Tolipov** — Founder & CEO. From Qo'qon, studies at Millat Umidi University (Tashkent). Builds the vision, the brand, and the team.
   - **Zaynobiddin Shaxobiddinov** — CTO. Owns the technical architecture, ML, and design tooling.
   - **Amirsaid Samigjanov** — Co-founder.
   - **Dilafruz Sobirova** — Co-founder.
4. **Why Qo'qon** — short paragraph on geography as identity. Fergana Valley has a thousand-year scholarly tradition. We didn't move to Tashkent to feel important. We split time deliberately.
5. **What we're hiring for** — short list of open roles (link to detailed JDs when they exist). Currently flag: _"Hunting for an ENTJ-type co-founder for ruthless ops execution. Email Murodjon directly."_
6. **Press & recognition** — logos when available: Hult Prize Uzbekistan National Finalist, any media coverage, partner schools, government endorsements. Empty-state allowed; flag `[NEEDS PRESS LOGOS]` until real.
7. **CTA** — Download for Android + Contact

---

## 7. THE CONTACT PAGE (`/contact`) — DETAILED SPEC

**Purpose:** funnel inquiries cleanly. Different visitors want different doors.

**Layout:** Left column = direct channels. Right column = a single contact form with a category dropdown.

**Direct channels (left):**
- 📧 **General:** hello@humopedia.com (placeholder until real)
- 📧 **Press:** press@humopedia.com
- 📧 **Partnerships:** partners@humopedia.com
- 📧 **Investors:** Murodjon directly — [direct email]
- 💬 **Telegram:** @humopedia (or current handle)
- 📍 **Tashkent / Qo'qon, Uzbekistan**

**Contact form (right):**
- Name
- Email
- I am a... (dropdown: Student / Parent / Teacher / Investor / Press / Partner / Other)
- Message
- Submit → routes to appropriate inbox by category

**Below form:** social row (Telegram, Instagram, YouTube, LinkedIn).

---

## 8. THE FOR-INVESTORS PAGE (`/for-investors`) — DETAILED SPEC (P1)

This page is gated *just enough* to filter serious from curious. Not password-protected, but dense.

**Sections:**
1. **The Ask** — current round, amount, terms (only if you're actively raising; otherwise "We are not currently raising. Tap below to be notified.")
2. **The Numbers** — MAU, DAU, retention curve (when ready), conversion rate, burn, runway
3. **The Moat** — 7-point list from Section 1.3 above
4. **The Market** — Uzbekistan: ~10M school-age population. Central Asia: ~25M. Turkic-Islamic sphere: ~400M. TAM/SAM/SOM breakdown.
5. **The Roadmap** — v2.0 (now) → v2.5 (Olympiad + HumoAI) → v3.0 (Humopedia Worlds) → v4.0 (Polymath Ecosystem)
6. **The Team** — founder bios, advisor logos when permission granted
7. **Contact** — direct email to Murodjon, calendar link

---

## 9. THE BLOG (`/blog`) — STRUCTURE (P2)

Content is the long-game moat. Build it cleanly even if posts are sparse at launch.

**Categories:**
- **Scholar Stories** — deep-dive profiles of Golden Age polymaths (Ibn Sina, Al-Khwarizmi, etc.) — 1 per month, becomes evergreen content
- **Learning Science** — how spaced repetition works, why streaks matter, Elo for adaptive difficulty (educational SEO + parent trust)
- **Founder Notes** — Murodjon's monthly reflections on building Humopedia from Qo'qon (humanizes the brand)
- **Product Updates** — feature launches, milestones, Olympiad recaps

**Tech:** MDX-based posts, frontmatter for metadata, tag system. Translatable per-post (each post has `en/`, `uz/`, `ru/` versions; if a translation is missing, fall back to EN with a banner: "This post is not yet available in [language]").

---

## 10. INTERNATIONALIZATION (i18n) — NON-NEGOTIABLE

### 7.1 Languages
- **English (en)** — global default, investor-facing
- **Uzbek Latin (uz)** — primary user audience
- **Russian (ru)** — secondary user audience (older users, Tashkent urban, regional spillover)

**Note:** Uzbek Cyrillic is NOT required for v1. If user demand emerges, add later.

### 7.2 Implementation rules
- Every string in a translation file. NOT hardcoded in JSX.
- Use namespaced keys: `home.hero.headline`, `olympiad.faq.q1`, etc.
- URL structure: `/en/...`, `/uz/...`, `/ru/...`. Default redirect by IP/browser language.
- Date/number formatting respects locale.
- RTL not needed (Uzbek Latin is LTR; Arabic ornament text is decorative only).
- Language switcher always accessible. State persists across session via cookie.

### 7.3 Translation quality
- Don't run machine translation and ship it. Generate a draft, but **flag every string** for human review before launch.
- Murodjon will review UZ personally. RU needs a native review (flag this).
- Tone consistency: warm-confident across all three. Don't get corporate in RU just because RU defaults sound colder.

---

## 11. TECH STACK RECOMMENDATIONS

**Default recommendation (Claude Code: confirm with Boss before scaffolding):**

- **Framework:** Next.js 14+ (App Router) — best DX for i18n, SSG/SSR, SEO out of the box
- **Styling:** Tailwind CSS + a design tokens file mapping the brand palette
- **Components:** shadcn/ui as the base, customized to brand
- **Animation:** Framer Motion for micro-interactions, Lottie for the Humo bird
- **i18n:** next-intl (modern, App Router-native)
- **CMS for blog:** MDX in-repo (simplest) OR Sanity/Contentlayer if blog scales
- **Forms:** Formspree or a simple Cloudflare Workers endpoint → email
- **Analytics:** Plausible or Umami (privacy-friendly, GDPR-clean) NOT Google Analytics
- **Hosting:** Vercel (free tier sufficient)
- **Domain:** humopedia.com (verify ownership before build)

**If Boss wants different stack — flag it, don't silently rebuild.**

---

## 12. SEO REQUIREMENTS

- **Meta tags per page per language.** Title under 60 chars, description under 155.
- **OpenGraph images** per page (the Humo bird + headline overlay, generated programmatically with `@vercel/og` or similar).
- **Structured data (JSON-LD):** Organization schema on home, EducationalOrganization on `/about`, Event schema on Olympiad page when active, Article schema on blog posts.
- **Sitemap.xml** with all language variants, properly hreflang-tagged.
- **robots.txt** allowing all crawlers.
- **Canonical URLs** set per page, language variants linked via `rel="alternate" hreflang`.
- **Target keywords (initial):**
  - EN: "uzbekistan edtech", "stem learning app uzbekistan", "math app uzbek students"
  - UZ: "matematika ilovasi", "STEM o'rganish", "o'quv ilovasi"
  - RU: "приложение для обучения математике узбекистан", "stem платформа узбекистан"

---

## 13. PERFORMANCE & ACCESSIBILITY

- **Lighthouse mobile target:** ≥ 90 on all four scores.
- **Image optimization:** Next.js `<Image>` everywhere. WebP/AVIF. Lazy-load below the fold.
- **Font loading:** `font-display: swap`. Subset Cyrillic + Latin Extended.
- **Total page weight goal:** Home page < 1MB on first load.
- **Accessibility:**
  - Semantic HTML (no `<div>` soup).
  - All images have meaningful alt text in the active language.
  - Color contrast ≥ WCAG AA on all text.
  - Keyboard navigable. Focus states visible.
  - Screen reader tested for nav and forms.

---

## 14. WHAT *NOT* TO DO

- **No floating particle backgrounds.** Cliché AI-website tell.
- **No "AI-powered" buzzword stuffing.** Show, don't shout.
- **No fake testimonials.** Empty state with `[NEEDS REAL TESTIMONIAL]` until real ones land.
- **No country flag emojis as language switchers.** (Languages ≠ countries — Russian is spoken in many places. Use language codes: EN / UZ / RU.)
- **No US/Western stock imagery.** If a photo shows people, they should be plausibly from Uzbekistan / Central Asia / the Turkic-Islamic sphere.
- **No dark mode in v1** unless Boss explicitly asks. Yellow brand on dark is hard to nail; ship light first.
- **No autoplay video with sound.**
- **No popup newsletter modals on first visit.** Trust costs nothing to lose and a lot to rebuild.

---

## 15. ASSETS NEEDED FROM BOSS (FLAG IF MISSING)

Generate a checklist file `ASSETS_NEEDED.md` listing every asset you need but don't have. Examples:
- Humo bird logo (SVG, multiple weights)
- App screenshots (5-7 per language, mocked into phone frames)
- Founder photos (Murodjon, Zaynobiddin, Amirsaid, Dilafruz)
- 60-second demo video
- Olympiad event photos (when first event runs)
- Real student/parent testimonials (when available)
- Feather Bold font file (or licensed source)

Do not ship the site with placeholders pretending to be real. Empty states are honest. Fakes are not.

---

## 16. LAUNCH CHECKLIST (DON'T SHIP UNTIL ALL ✅)

- [ ] All pages render in EN / UZ / RU without missing strings
- [ ] Lighthouse mobile ≥ 90 on Home, Olympiad, For-Investors
- [ ] Forms tested — submissions land in real inbox
- [ ] Privacy policy + Terms drafted and reviewed
- [ ] Play Store link works and goes to the live app listing
- [ ] Telegram link goes to the official channel
- [ ] OG images render correctly when shared on Telegram, WhatsApp, LinkedIn, Twitter
- [ ] hreflang tags validated
- [ ] Sitemap submitted to Google Search Console + Yandex Webmaster
- [ ] Custom domain mapped, HTTPS enforced
- [ ] 404 page designed (Humo bird looking confused, link back home)
- [ ] Mobile tested on a real device, not just DevTools

---

## 17. EXECUTION ORDER (FOR CLAUDE CODE)

1. **Confirm scope and stack with Boss.** Ask before assuming. (Stack default: Section 11.)
2. **Scaffold project structure** — pages, i18n setup, Tailwind config with brand tokens, base layout (header/footer).
3. **Build Home page first, top to bottom, in English only.** Get the visual right.
4. **Wire up i18n** — extract all strings to `en.json`, then duplicate to `uz.json` and `ru.json` with translated values. **Flag every UZ string for Boss's review and every RU string for native review.**
5. **Build P0 pages in this exact order:** `/olympiad` → `/mission` → `/about` → `/contact` → `/legal/privacy` → `/legal/terms`.
6. **Build P1 pages once P0 is live:** `/app` → `/for-parents` → `/for-investors`.
7. **Defer P2** (`/blog`) until at least 3 posts exist as MDX. Do not ship an empty blog.
8. **Add OG images, sitemap, robots, structured data.**
9. **Lighthouse audit + fix.** Don't move on with mobile scores below 90.
10. **Generate `ASSETS_NEEDED.md`** with everything still missing.
11. **Deploy to Vercel preview.** Send Boss the URL for review BEFORE production.
12. **Iterate on Boss's feedback.** Then map custom domain.

---

## 18. ONE-LINE NORTH STAR FOR THIS BUILD

> _If a 14-year-old in Fergana lands on this site at 11pm on a Tuesday, do they download the app before they put their phone down? If yes, the site is done. If no, find the friction and kill it._

---

_End of prompt. Acknowledge receipt, then ask Boss to confirm tech stack (Section 11) before scaffolding. Scope is locked: full multi-page site, three audiences equal-weight, "Download for Android" as the universal primary CTA on every page._