# 🏨 Elara Hotel & Spa — Multi-Page Website

A premium, fully responsive 4-page hotel website built with React + React Router.

---

## 📁 Folder Structure

```
elara-hotel/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx                  ← Router setup, layout wrapper
│   ├── index.js                 ← React entry point
│   │
│   ├── components/
│   │   ├── Navbar.jsx           ← Fixed nav, mobile menu, scroll behavior
│   │   ├── Footer.jsx           ← Links, socials, contact info
│   │   └── Reveal.jsx           ← Scroll-triggered animation wrapper
│   │
│   ├── pages/
│   │   ├── HomePage.jsx         ← Hero, marquee, about, services, testimonials, CTA
│   │   ├── RoomsPage.jsx        ← Room grid, filters, detail modal
│   │   ├── GalleryPage.jsx      ← Masonry gallery, category filter, lightbox
│   │   └── ContactPage.jsx      ← Form, map, contact info, FAQ accordion
│   │
│   └── styles/
│       └── global.css           ← Design tokens, animations, utility classes
│
├── package.json
└── README.md
```

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm start

# 3. Production build
npm run build
```

---

## 📄 Pages

| Route      | Page         | Contents |
|------------|--------------|----------|
| `/`        | Home         | Hero, marquee strip, About section, Services grid, Feature callout, Testimonial carousel, CTA |
| `/rooms`   | Rooms & Suites | Category filter tabs, 6 room cards, detail modal, amenities grid, CTA |
| `/gallery` | Photo Gallery | Category filter pills, masonry grid, hover effects, lightbox with arrows, stats strip |
| `/contact` | Contact Us   | Contact strip, reservation form, map placeholder, FAQ accordion |

---

## 🎨 Design System

| Token         | Value     | Use |
|---------------|-----------|-----|
| `--cream`     | `#F8F4EE` | Page background |
| `--beige`     | `#EDE8DF` | Secondary sections |
| `--gold`      | `#C9A84C` | Accents, CTAs, borders |
| `--charcoal`  | `#1E1E1E` | Dark sections, text |
| `--slate`     | `#5A5A5A` | Body copy |
| `--mist`      | `#9A9590` | Labels, secondary text |

**Fonts:**
- **Display:** Cormorant Garamond — editorial, romantic, refined
- **Body:** DM Sans — clean, minimal, highly legible

---

## ✨ Features

- ✅ **4 fully distinct pages** with React Router
- ✅ **Page transitions** — fade-up animation on route change
- ✅ **Scroll-reveal animations** — Intersection Observer on every section
- ✅ **Mobile responsive** — full-screen hamburger menu, fluid grids
- ✅ **Rooms page** — filter tabs, hover cards, full detail modal
- ✅ **Gallery page** — category filter, masonry layout, lightbox with prev/next
- ✅ **Contact page** — multi-field form, loading state, success screen, FAQ accordion
- ✅ **Testimonial carousel** — auto-rotating with dot controls
- ✅ **Marquee strip** — animated scrolling text
- ✅ **404 page** — custom branded not-found page
- ✅ Zero external UI library dependencies

---

## 🧩 Reusable Components

| Component   | Props | Description |
|-------------|-------|-------------|
| `<Navbar>`  | —     | Fixed, transparent on hero, frosted glass on scroll, mobile hamburger |
| `<Footer>`  | —     | Social icons, nav links, service list, contact info |
| `<Reveal>`  | `delay`, `direction`, `style` | Scroll-triggered fade/slide animation wrapper |