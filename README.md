# 🏆 CRED Website Clone – React.js

A fully responsive, pixel-perfect clone of the CRED website built with React.js, Vite, Tailwind CSS, and Framer Motion.

---

## 🚀 Quick Start (Step-by-Step)

### Prerequisites
Make sure you have installed:
- **Node.js** v18+ → https://nodejs.org
- **npm** v9+ (comes with Node.js)

Check your versions:
```bash
node --version   # should be 18+
npm --version    # should be 9+
```

---

### Step 1 – Move into the project folder
```bash
cd cred-clone
```

### Step 2 – Install all dependencies
```bash
npm install
```
This installs React, Framer Motion, Swiper, Tailwind, and everything else (~2 min).

### Step 3 – Start the development server
```bash
npm run dev
```

### Step 4 – Open in browser
```
http://localhost:5173
```

That's it! 🎉

---

## 📦 Build for Production

```bash
npm run build       # creates /dist folder
npm run preview     # preview production build locally
```

---

## 📁 Project Structure

```
cred-clone/
├── public/
│   └── cred-icon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed navbar with scroll behavior
│   │   ├── Hero.jsx            # Fullscreen hero with floating cards
│   │   ├── About.jsx           # Trust & exclusivity section
│   │   ├── Features.jsx        # 6 feature cards with hover effects
│   │   ├── Stats.jsx           # Animated counters section
│   │   ├── NeoPOP.jsx          # 3D tilt cards / NeoPOP UI
│   │   ├── Testimonials.jsx    # Swiper slider with reviews
│   │   ├── Security.jsx        # Security features grid
│   │   ├── Download.jsx        # App download CTA
│   │   ├── Footer.jsx          # Full footer with links
│   │   └── Loader.jsx          # Animated loading screen
│   ├── hooks/
│   │   └── useCustomCursor.js  # Custom cursor logic
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles + Tailwind
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## 🎨 Tech Stack Used

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite** | Build tool (blazing fast HMR) |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Page animations, scroll reveals |
| **Swiper.js** | Testimonial carousel |
| **React CountUp** | Animated stat counters |
| **React Intersection Observer** | Scroll-triggered animations |
| **React Icons** | Icon library |
| **Bunny Fonts CDN** | Clash Display + General Sans fonts |

---

## ✨ Features Implemented

### UI/Design
- [x] Dark theme with `#0a0a0a` background
- [x] Gold accent color (`#d4af37`) throughout
- [x] **Clash Display** typeface (display/headings)
- [x] **General Sans** (body text)
- [x] **JetBrains Mono** (monospace labels)
- [x] Noise texture overlay for premium feel
- [x] Grid background lines (hero)
- [x] Custom CSS scrollbar
- [x] Fully responsive (mobile → desktop)

### Animations
- [x] Custom gold cursor with follower (desktop)
- [x] Animated loading screen with progress bar
- [x] Hero parallax on scroll
- [x] Staggered text reveal on load
- [x] Floating card animations (CSS keyframes)
- [x] Scroll-triggered fade-up for all sections
- [x] **3D tilt cards** in NeoPOP section
- [x] Swiper autoplay carousel (testimonials)
- [x] Animated stat counters (react-countup)
- [x] Marquee/ticker in hero section
- [x] NeoPOP button press effect (translateY)

### Sections
- [x] Navbar (transparent → frosted glass on scroll)
- [x] Hero (fullscreen, floating cards, marquee)
- [x] About / Trust (grid layout, checklist)
- [x] Features (6 cards with icons + hover effects)
- [x] Stats (animated counters)
- [x] NeoPOP Cards (3D tilt glassmorphism)
- [x] Testimonials (Swiper slider + app store ratings)
- [x] Security (green theme, certifications)
- [x] Download CTA (gold glow button)
- [x] Footer (4-column links + socials)
- [x] Mobile hamburger menu

---

## 🛠️ Common Issues & Fixes

### Fonts not loading?
The project uses Bunny Fonts CDN in `index.html`. Make sure you're connected to the internet when running locally.

### Swiper CSS not found?
Run `npm install swiper` again and ensure the CSS imports in `Testimonials.jsx`:
```js
import 'swiper/css'
import 'swiper/css/pagination'
```

### Port 5173 already in use?
```bash
npm run dev -- --port 3000
```

### Framer Motion errors?
```bash
npm install framer-motion@latest
```

---

## 🎯 Customization Tips

### Change gold color
In `tailwind.config.js`, update:
```js
gold: '#d4af37',
'gold-light': '#f0c94a',
```

### Add a new section
1. Create `src/components/YourSection.jsx`
2. Import in `App.jsx`
3. Add `<YourSection />` in `<main>`

### Disable the custom cursor
In `App.jsx`, remove the cursor divs:
```jsx
{/* delete these two lines */}
<div ref={cursorRef} className="cursor hidden md:block" />
<div ref={followerRef} className="cursor-follower hidden md:block" />
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Behavior |
|---|---|---|
| Mobile | < 640px | Single column, no custom cursor |
| Tablet | 640px–1024px | 2 columns |
| Desktop | > 1024px | Full 3-column layouts |

---

## 🔗 Deployment

### Deploy to Vercel (easiest)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# drag /dist folder to netlify.com
```

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts:
# "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## 📄 License
This is a UI clone built for educational purposes. CRED® is a registered trademark of Dreamplug Technologies Pvt Ltd.
