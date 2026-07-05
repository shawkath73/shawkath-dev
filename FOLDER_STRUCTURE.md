# 📁 Complete Folder Structure

## Project Organization

```
shawkath-dev/
│
├── 📁 node_modules/                  # Dependencies (auto-generated)
│
├── 📁 public/                        # Static assets
│   └── hero-portrait.jpeg            # Hero section portrait image
│
├── 📁 src/                           # Source code
│   │
│   ├── 📁 app/                       # Next.js App Router
│   │   ├── 📄 layout.js              # Root layout — wraps all pages with DataProvider, DockNav, Footer
│   │   ├── 📄 page.js                # Homepage (Loader, Ticker, Hero, Tech Stack, Connect sections)
│   │   ├── 📄 globals.css            # Global styles, CSS variables, keyframe animations
│   │   ├── 📄 favicon.ico            # Site favicon
│   │   │
│   │   ├── 📁 about/
│   │   │   └── 📄 page.js            # /about — bio, skills, education, experience timeline
│   │   │
│   │   ├── 📁 projects/
│   │   │   └── 📄 page.js            # /projects — projects grid with filtering and tags
│   │   │
│   │   ├── 📁 blog/
│   │   │   ├── 📄 page.js            # /blog — blog post listing with category filter
│   │   │   └── 📁 [slug]/
│   │   │       └── 📄 page.js        # /blog/[slug] — dynamic individual post page
│   │   │
│   │   └── 📁 contact/
│   │       └── 📄 page.js            # /contact — EmailJS contact form + social links
│   │
│   ├── 📁 components/                # Shared React components
│   │   ├── 📄 DockNav.js             # Fixed bottom macOS-style dock navigation bar
│   │   ├── 📄 FloatingNavbar.js      # Top floating navbar with scroll progress + mobile menu
│   │   ├── 📄 Footer.js              # Site footer with logo, socials, copyright
│   │   ├── 📄 DynamicBackground.js   # Three.js 3D animated background canvas
│   │   ├── 📄 AdminPanel.js          # Admin panel for CRUD on portfolio data
│   │   └── 📄 Navigation.js          # (Legacy) basic navigation — superseded by FloatingNavbar
│   │
│   └── 📁 context/                   # React Context providers
│       ├── 📄 DataContext.js         # All portfolio data (projects, blog, about, contact) + CRUD methods
│       └── 📄 ThemeContext.js        # (Kept for reference) dark/light theme management
│
├── 📄 .gitignore                     # Git ignore rules
├── 📄 eslint.config.mjs              # ESLint configuration
├── 📄 jsconfig.json                  # JS path aliases (@/ → src/)
├── 📄 next.config.mjs                # Next.js configuration
├── 📄 package.json                   # Dependencies & scripts
├── 📄 package-lock.json              # Locked dependency tree
├── 📄 postcss.config.mjs             # PostCSS configuration for Tailwind v4
├── 📄 tailwind.config.js             # Tailwind CSS configuration
└── 📄 README.md                      # Project documentation
```

---

## 📋 File Descriptions

### Root Layout & Entrypoint

| File | Purpose |
|------|---------|
| `src/app/layout.js` | Root layout. Wraps every page with `DataProvider`. Renders `Footer` and `DockNav` globally. `AdminPanel` is imported but currently commented out. |
| `src/app/globals.css` | Global base styles, CSS variables (colors, fonts), utility classes (`.container`, `.btn-primary`, `.section-label`, `.red-line`, `.grid-bg`, `.ticker-wrap`), and keyframe animations. |

### Homepage Components (`src/app/page.js`)

| Component | Description |
|-----------|-------------|
| `Loader` | Brutalist full-screen loading screen with block-fill progress bar. Auto-hides after ~3.1 s. |
| `Ticker` | Infinite scrolling marquee strip with developer roles and status messages. |
| `HireBadge` | Circular spinning SVG text badge ("HIRE ME · DEVELOPER · DESIGNER") with a centre link to `/contact`. |
| Hero Section | Split 50/50 grid — left: portrait + red colour block + `HireBadge`; right: tagline, description, Resume/Contact CTAs, and stats. |
| Tech Stack Section | Three skill-bar cards: Frontend, Backend, ML/AI — each with animated progress bars. |
| Connect Strip | Social links (GitHub, LinkedIn, Twitter, Email) and a "Get in Touch" CTA. |

### Page Routes

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/page.js` | Homepage |
| `/about` | `app/about/page.js` | About page: bio, skills, education, experience |
| `/projects` | `app/projects/page.js` | Projects page: filterable grid with tech tags, live/GitHub links |
| `/blog` | `app/blog/page.js` | Blog listing with category filter |
| `/blog/[slug]` | `app/blog/[slug]/page.js` | Dynamic individual blog post |
| `/contact` | `app/contact/page.js` | Contact form (EmailJS) + social links |

### Components

| Component | Description |
|-----------|-------------|
| `DockNav.js` | Fixed bottom pill-shaped navigation dock. Animated red bubble tracks the active page. Links: About, Projects, Home, Articles, Contact. |
| `FloatingNavbar.js` | Fixed top floating navbar. Features: logo, desktop nav links with active underline + hover pills, "Hire Me" CTA button, mobile hamburger drawer, and a red scroll-progress bar at the very top of the page. |
| `Footer.js` | Slim footer with the "Shawkath" brand logo, GitHub/LinkedIn/Twitter icon links, and a year-auto-updated copyright notice. |
| `DynamicBackground.js` | Three.js 3D animated background rendered via `@react-three/fiber`. |
| `AdminPanel.js` | Slide-in admin panel for managing all portfolio content. Currently disabled in `layout.js`. |
| `Navigation.js` | Legacy basic nav component. No longer used; `FloatingNavbar` is the active navbar. |

### Context Providers

| Context | Purpose |
|---------|---------|
| `DataContext.js` | Manages all portfolio data: `hero`, `about`, `projects`, `experience`, `blog`, `contact`. Exposes full CRUD methods. Persists state to `localStorage` under the `portfolioData` key. |
| `ThemeContext.js` | Manages dark/light theme state. Currently not wired into the layout (site uses a fixed dark palette). |

---

## 🎯 Component Hierarchy

```
RootLayout (layout.js)
└── DataProvider (DataContext)
    ├── {children}   ← each page renders here
    │   ├── / → page.js (Loader → Home)
    │   ├── /about → about/page.js
    │   ├── /projects → projects/page.js
    │   ├── /blog → blog/page.js
    │   ├── /blog/[slug] → blog/[slug]/page.js
    │   └── /contact → contact/page.js
    ├── Footer
    └── DockNav
```

---

## 🔄 Data Flow

```
DataContext (initialData + localStorage)
      ↓
useData() hook consumed by every page/component
      ↓
User edits via AdminPanel → updateData()
      ↓
State update → localStorage.setItem('portfolioData', ...)
      ↓
All pages re-render with updated content
```

---

## 🎨 Styling Architecture

```
globals.css
├── Google Fonts imports (Bebas Neue, Space Mono)
├── CSS Variables (--bg, --primary, etc.)
├── Base reset & body styles
├── Utility classes (.container, .btn-primary, .btn-outline, .section-label, .grid-bg, .ticker-wrap)
└── Keyframe animations (ticker-scroll, spin-text, etc.)
    ↓
Tailwind CSS v4 utility classes (inline in JSX)
    ↓
Framer Motion (whileInView, whileHover, layout animations)
```

---

## 📦 Dependency Summary

### Core
- `next` 16.0.8 — React framework with App Router
- `react` / `react-dom` 19.2.1 — UI library

### 3D Graphics
- `three` ^0.181.2 — 3D engine
- `@react-three/fiber` ^9.4.2 — React renderer for Three.js
- `@react-three/drei` ^10.7.7 — helper components

### UI / UX
- `framer-motion` ^12.23.25 — animation library
- `lucide-react` ^0.556.0 — icon library
- `react-hot-toast` ^2.6.0 — toast notifications
- `tailwindcss` ^4 — utility-first CSS (dev dependency)

### Integrations
- `@emailjs/browser` ^4.4.1 — client-side email delivery for the contact form

---

## 💡 Tips for Customization

- **Colors** — Edit CSS variables at the top of `globals.css`
- **Content** — Edit initial data in `src/context/DataContext.js` → `initialData` object, or use `AdminPanel`
- **Nav links** — Edit the `LINKS` array in `DockNav.js` and `links` array in `FloatingNavbar.js`
- **Hero photo** — Replace `public/hero-portrait.jpeg`
- **Ticker text** — Edit the `items` array in the `Ticker` component inside `page.js`
- **3D Effects** — Customize `DynamicBackground.js`
- **Animations** — Adjust Framer Motion props (`transition`, `whileInView`, etc.) in any component

---

This structure ensures:
✅ Clear separation of concerns (pages vs. components vs. context)  
✅ Scalable App Router architecture  
✅ Reusable, self-contained components  
✅ Centralized state management via Context API  
✅ Easy content management without touching component code  
