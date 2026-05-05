# Humopedia UI/UX Memory

## Project Overview
- Django app with trilingual support (EN/UZ/RU)
- STEM mastery platform for students aged 14-22 in Uzbekistan
- Hult Prize competition entry -- needs to impress judges in 10-30 seconds

## Design System
- **Fonts**: Space Grotesk (display) + Inter (body), loaded via Google Fonts with `display=swap`
- **Brand Colors**: `#FED00D` (yellow), `#1A1A1A` (black), `#FFFEF7` (off-white)
- **Accessible Orange**: `#E07800` (darkened for WCAG AA on white, replaces `#F49000` for text)
- **Gray**: `#5A5A5A` (darkened for better contrast, original `#6B6B6B` kept as `--gray-mid`)
- **Gray Light**: `#F0EDE8` (card backgrounds)
- **Duolingo Palette**: green/blue/purple/red/peach/teal with `-light` and AA-safe `-darker` variants
- **AA-safe text shades**: `--green-darker: #2B7A00`, `--blue-darker: #0A6FA8`, `--purple-darker: #7929C4`, `--red-dark: #D93636`, `--peach-dark: #C47400`, `--teal-dark: #0D9488`
- **Spacing**: 4px base scale via CSS custom properties (--sp-1 through --sp-20)
- **Radii**: 12/20/28/32px + 100px pill
- **Easing**: `--ease-bounce: cubic-bezier(0.17, 0.67, 0.3, 1.33)` for hover effects
- **Card hover**: Standardized to `rotate(-1deg)` + `translateY(-10px)`
- **Shadows**: 4-tier scale (sm/md/lg/xl) + section-specific tinted hover shadows

## Section Background Map (Duolingo Redesign)
- Hero: gradient white/#FFF9E0 | Marquee: yellow | Problem: black
- Pillars: `--green-light` | How: `--blue-light` | Mastery: `--purple-light`
- Traction: `--peach-light` | Olympiad: `--teal-light` | Parents: `--red-light`
- Final CTA: `--green-darker` (#2B7A00) NOT bright green -- darkened for AA
- Footer: black

## File Structure
- `templates/base.html` -- Base template (preloader, cursor, head, scripts)
- `templates/partials/header.html` -- Header with mobile nav overlay + mobile extras
- `templates/partials/footer.html` -- Footer with `.footer__logo-link` (not `.header__logo`)
- `templates/pages/home.html` -- Homepage sections
- `static/css/style.css` -- Single CSS file, ~2280+ lines
- `static/js/main.js` -- GSAP animations, cursor, FAQ accordion
- `core/translations.py` -- All trilingual strings

## Logo System
- Logo is `static/images/logo.png` (565KB) -- used in preloader, header, footer
- Header logo: `.logo-img` 32x32 | Footer: `.logo-img--footer` 36x36
- Preloader: `.preloader__logo` clamp(80px, 20vw, 140px) with pulse animation
- Parents mascot: `parents-mascot.png` referenced but FILE DOES NOT EXIST

## Mobile Nav Architecture
- `nav__mobile-extras` inside `<nav>` overlay: download CTA + lang-switcher
- Mobile (<900px): Full-screen yellow overlay, visibility:hidden with delayed transition
- JS closes nav on: nav-link, mobile CTA, lang-btn click, Escape key
- **Breakpoint listener** auto-closes nav if viewport crosses 900px while open
- `.header.nav-open` removes `backdrop-filter` to avoid containing-block bug
- `.header__cta { display: none !important }` overrides `.btn { display: inline-flex }`
- `closeMobileNav()` helper centralizes all close-state cleanup (DRY)
- `header` null-guarded inside mobile menu handlers for safety
- **backdrop-filter gotcha**: creates a new containing block, breaking position:fixed on children

## Key Patterns
- BEM naming | `prefers-reduced-motion` fully supported
- All decorative inline SVGs have `aria-hidden="true"`
- Mobile nav uses `visibility: hidden` with delayed transition for a11y
- Qoqon section removed from about page; Golden Age removed from homepage
- `pillars_title` and `parents_mascot` keys in all three translations

## Static Images
- `static/images/logo.png` -- 565KB (exists)
- `static/images/default.jpg` -- 47KB placeholder (exists)
- `static/images/parents-mascot.png` -- MISSING, needs to be created

## Known Pre-existing Issues
- No keyboard focus trap in mobile nav overlay (Tab can escape to elements behind it)
