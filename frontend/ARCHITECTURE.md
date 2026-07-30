# Jago Towing — Architecture Decisions

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v3 + shadcn/ui (New York style, zinc base)
- **Images:** next/image (mandatory for all photos)
- **Animation:** Framer Motion (scroll-triggered)
- **Gallery:** react-photo-view (lightbox)
- **Email:** Resend API
- **Deploy:** Vercel (standard deployment, NO `output: 'export'`)

## Route Map

| Route | File | Type | Description |
|-------|------|------|-------------|
| `/` | `src/app/page.tsx` | Static (SSG) | Landing page (from Stitch design) |
| `/layanan` | `src/app/layanan/page.tsx` | Static | Service overview |
| `/layanan/towing-mobil` | `src/app/layanan/towing-mobil/page.tsx` | Static | Car towing detail |
| `/layanan/towing-hidrolis` | `src/app/layanan/towing-hidrolis/page.tsx` | Static | Hydraulic towing detail |
| `/layanan/towing-moge` | `src/app/layanan/towing-moge/page.tsx` | Static | Motorcycle towing detail |
| `/layanan/alat-berat` | `src/app/layanan/alat-berat/page.tsx` | Static | Heavy equipment detail |
| `/armada` | `src/app/armada/page.tsx` | Static | Fleet showcase |
| `/galeri` | `src/app/galeri/page.tsx` | Static | Photo gallery + lightbox |
| `/hubungi-kami` | `src/app/hubungi-kami/page.tsx` | Static | Contact page + form |
| `POST /api/contact` | `src/app/api/contact/route.ts` | API | Contact form handler → Resend |

## Component Tree

### Shared Components (`src/components/`)
```
components/
├── layout/
│   ├── Navbar.tsx          ← sticky, blur bg, mobile hamburger, brand + nav + CTA
│   ├── Footer.tsx          ← dark bg, red border top, info + nav + copyright
│   └── WhatsAppFloat.tsx   ← green FAB, fixed bottom-right, pulse animation
├── ui/
│   ├── SectionTitle.tsx    ← reusable h2 with red accent bar
│   ├── ServiceCard.tsx     ← dark card, hover border effect, image + text
│   ├── StatsBar.tsx        ← 4 stats: 24/7, 500+, 4 Pulau, 100%
│   ├── Breadcrumb.tsx      ← breadcrumb navigation
│   └── CTABanner.tsx       ← red background CTA section
└── (shadcn/ui components installed via CLI)
```

### Page-Specific Components
- Landing page sections (hero, services grid, features grid, CTA)
- Gallery grid + lightbox wrapper
- Fleet cards with specs
- Contact form with validation
- Service detail sections (FAQ, process steps, coverage)

## Data Flow

### Contact Form
```
[User fills form] 
  → Client-side validation (regex for HP Indonesia)
  → Rate limit check (localStorage, max 3/hour)
  → POST /api/contact (JSON body)
  → Server validates fields
  → Resend API call (email to info@jagotowing.com)
  → Generate WhatsApp deeplink
  → Return { success: true, whatsapp_url: "..." }
  → Client shows success + WhatsApp redirect option
```

### Navigation
- Navbar: links to all main routes
- Footer: duplicate nav links
- Breadcrumb: on all sub-pages
- Service pages: "Related Services" section linking to other services

## Asset Strategy

### Photos (34 files)
- Source: `../assets/Foto/ADN02261.jpg` — `ADN02294.jpg`
- Destination: `public/assets/foto/` (lowercase)
- All rendered via `next/image` with:
  - `sizes` attribute matching grid layout
  - `priority={true}` only for above-fold images
  - Lazy loading for below-fold
  - Descriptive `alt` text

### Video
- Source: `../assets/video/final.mp4` (~80MB)
- Destination: `public/assets/video/final.mp4`
- Used in: hero section as background (muted, autoplay, loop)
- Fallback: poster image (ADN02261.jpg)

### Photo Assignment
| Photo Range | Category | Usage |
|-------------|----------|-------|
| ADN02261-ADN02264 | Towing Mobil | Service page, hero, gallery |
| ADN02265-ADN02269 | General/Armada | Armada page, overview |
| ADN02270-ADN02273 | Towing Hidrolis | Service page, gallery |
| ADN02274-ADN02279 | Operations | Gallery, general |
| ADN02280-ADN02283 | Towing Moge | Service page, gallery |
| ADN02284-ADN02289 | Fleet/Armada | Armada page, gallery |
| ADN02290-ADN02293 | Alat Berat | Service page, gallery |
| ADN02294 | Contact/General | Contact page hero |

## SEO Strategy
- Per-page metadata (title, description, keywords)
- JSON-LD: LocalBusiness schema in layout.tsx
- sitemap.ts: auto-generated sitemap
- robots.ts: allow all, disallow /api/
- manifest.ts: PWA basics
- Open Graph + Twitter cards
- Canonical URLs

## Environment Variables
| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes | API key from resend.com |
