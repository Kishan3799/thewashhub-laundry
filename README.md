# 🫧 The Wash Hub Laundry — Scroll Animation Website

A premium, production-ready laundry service marketing website with Apple-style scroll-driven frame animation, Framer Motion transitions, and buttery smooth Lenis scrolling.

---

## 🚀 Getting Started

```bash
cd thewashhub-laundry
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎬 Setting Up Video Frames

### Step 1 — Extract frames from your video

```bash
# Standard extraction at 24fps (produces scene00001.png, scene00002.png...)
ffmpeg -i laundry_video.mp4 -r 24 "Laundry Frames/scene%05d.png"

# For better quality with WebP (smaller files, ~30% savings)
ffmpeg -i laundry_video.mp4 -r 24 -vf "scale=1920:-1" "Laundry Frames/scene%05d.webp"
```

The `public/frames` folder is a **Windows junction** pointing to the `Laundry Frames` folder in this repo. Any frames you place in `Laundry Frames/` are automatically served by Next.js.

> **Current setup:** 404 frames (`scene00001.png` → `scene00404.png`)

### Step 2 — Update the frame count in page.tsx

Open `src/app/page.tsx` and update:

```typescript
const TOTAL_FRAMES = 404; // ← change to your actual frame count
const FRAME_BASE_PATH = '/frames/scene'; // ← matches scene00001.png prefix
const FRAME_EXTENSION = '.png'; // ← or '.webp' if you converted
const FRAME_PADDING = 5; // ← 5 digits for scene00001, 4 for frame_0001
```

### Step 3 — Adjust scroll height (optional)

The `scrollHeight` prop on `<VideoScrubber>` controls how much scrolling drives the animation:

```tsx
<VideoScrubber
  scrollHeight="800vh"  // ← increase for slower/longer animation
  ...
/>
```

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          Root layout with Lenis smooth scroll provider
│   ├── LenisProvider.tsx   Client-side Lenis initialization
│   ├── page.tsx            Homepage — assembles all sections
│   └── globals.css         Base styles, Tailwind v4 @theme tokens, animations
├── components/
│   ├── Navbar.tsx          Fixed nav with blur backdrop + mobile hamburger
│   ├── HeroSection.tsx     Full-screen hero with floating bubble particles
│   ├── VideoScrubber.tsx   ★ Scroll-driven frame animation (THE KEY COMPONENT)
│   ├── StepSection.tsx     Reusable animated section for each service step
│   ├── ProgressRail.tsx    Fixed left sidebar with step progress dots
│   ├── HappyCustomer.tsx   Stats + testimonials section
│   └── FooterCTA.tsx       Booking CTA + footer
├── hooks/
│   └── useLenis.ts         Lenis smooth scroll hook
public/
└── frames/ → ../Laundry Frames  (Windows junction)
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-navy` | `#0D1B2A` | Primary background |
| `--color-navy-mid` | `#152336` | Cards, section backgrounds |
| `--color-blue` | `#4FACFE` | Primary accent |
| `--color-teal` | `#00F2FE` | Gradient end / secondary accent |
| `--color-off-white` | `#F8FAFB` | Text |
| Gradient | `135deg #4FACFE → #00F2FE` | CTAs, active states |

**Fonts:** Poppins (headings) + Inter (body) — loaded from Google Fonts via `next/font`.

---

## 📦 Customising Service Steps

Edit the `STEP_SECTIONS` array in `src/app/page.tsx`:

```typescript
{
  stepNumber: '01',
  tag: 'Step 01 — Pickup',
  title: 'We come to your door',
  accentWord: 'your door',        // ← this word gets the gradient
  description: '...',
  details: ['Detail 1', 'Detail 2', 'Detail 3'],
  icon: '🚗',                     // ← emoji shown in the visual card
  visualLabel: 'Door Pickup',
  visualSub: 'Driver arrives at your schedule',
  id: 'step-01',                  // ← must match ProgressRail sectionId
  // reverse: true,               // ← flip layout for even steps
}
```

---

## ⚡ Performance Notes

- **Frames:** Loading all 404 frames on mount shows a progress bar. For production, convert PNGs to WebP:
  ```bash
  cd "Laundry Frames"
  for %f in (*.png) do ffmpeg -i "%f" -q:v 80 "%~nf.webp"
  ```
- **Lenis:** Automatically disabled on mobile (< 768px) for native touch performance
- **Framer Motion:** Uses `viewport: { once: true }` so animations only play once
- **GSAP ScrollTrigger:** Uses `scrub: 1` for smooth, lag-free frame updates

---

## 🛠️ Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| Next.js | 16 | Framework (App Router) |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Utility CSS (v4 CSS-based config) |
| Framer Motion | 12 | Section animations |
| GSAP + ScrollTrigger | 3 | Frame scrubbing |
| Lenis | 1.3 | Smooth scrolling |
| Lucide React | 1 | Icons |

---

## 📋 Scripts

```bash
npm run dev      # Start development server (Turbopack)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Lint check
```
