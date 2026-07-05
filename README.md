# 🚀 Shawkath — Full Stack Developer Portfolio

A fully dynamic, modern portfolio website built with **Next.js 16**, **React 19**, **Three.js**, and **Tailwind CSS v4**. Features a brutalist dark aesthetic, multi-page routing, animated dock navigation, floating navbar, and a complete admin panel for content management.

## ✨ Features

### 🎨 Design & UI
- **Brutalist Dark Theme** — Deep `#080808` background, `#8b0000` (dark red) accents, `#f0ede8` off-white text
- **Bebas Neue + Space Mono** typography — bold display and monospace pairing
- **Glassmorphism Navbar** — Frosted-glass floating navigation with scroll-aware border
- **Responsive Design** — Fully responsive across all devices
- **Smooth Animations** — Framer Motion powered animations throughout

### 🧭 Navigation
- **DockNav** — Fixed macOS-style dock at the bottom of every page (Home, About, Projects, Articles, Contact)
- **FloatingNavbar** — Top floating navbar with active underline, hover pills, scroll progress bar, and mobile hamburger drawer
- **Scroll Progress Bar** — Red `#8b0000` indicator tracking page scroll depth

### 🏠 Homepage (`/`)
- **Brutalist Loader** — Block-fill percentage progress screen on first visit
- **Ticker Strip** — Scrolling marquee of roles and status messages
- **Hero Section** — Split-grid layout: portrait photo (left) + tagline/CTA (right)
- **Spinning Hire Me Badge** — Circular SVG text badge linked to `/contact`
- **Tech Stack Section** — Skill bars for Frontend, Backend, and ML/AI
- **Connect Strip** — Social links (GitHub, LinkedIn, Twitter, Email) and CTA

### 📄 Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, tech stack, and connect sections |
| `/about` | Full about page with bio, skills, education, and experience |
| `/projects` | Projects grid with filtering, tech tags, and live/GitHub links |
| `/blog` | Blog post listing with category filter |
| `/blog/[slug]` | Dynamic individual blog post page |
| `/contact` | Contact form (powered by EmailJS) + social links |

### 🛠️ Admin Panel
- **Password Protected** — Secure admin access
- **Full CRUD Operations** — Manage all data stored in `DataContext`
- **LocalStorage Persistence** — All content changes persist across sessions

## 🗂️ Project Structure

```
shawkath-dev/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── layout.js               # Root layout — DataProvider, DockNav, Footer
│   │   ├── page.js                 # Homepage (Loader, Ticker, Hero, Tech Stack, Connect)
│   │   ├── globals.css             # Global styles, CSS variables, animations
│   │   ├── about/
│   │   │   └── page.js             # About page
│   │   ├── projects/
│   │   │   └── page.js             # Projects page
│   │   ├── blog/
│   │   │   ├── page.js             # Blog listing page
│   │   │   └── [slug]/
│   │   │       └── page.js         # Dynamic blog post page
│   │   └── contact/
│   │       └── page.js             # Contact page (EmailJS)
│   ├── components/
│   │   ├── DockNav.js              # Fixed bottom dock navigation
│   │   ├── FloatingNavbar.js       # Top floating navbar with scroll bar
│   │   ├── Footer.js               # Footer with logo, socials, copyright
│   │   ├── DynamicBackground.js    # Three.js 3D animated background
│   │   ├── AdminPanel.js           # Admin panel for content management
│   │   └── Navigation.js           # (Legacy) basic nav — superseded by FloatingNavbar
│   └── context/
│       ├── DataContext.js          # All portfolio data + CRUD methods
│       └── ThemeContext.js         # (Kept for reference) theme management
├── public/
│   └── hero-portrait.jpeg          # Hero section portrait
├── package.json
├── tailwind.config.js
├── next.config.mjs
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd shawkath-dev
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Technologies Used

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.0.8 | React framework (App Router) |
| `react` / `react-dom` | 19.2.1 | UI library |
| `three` | ^0.181.2 | 3D graphics engine |
| `@react-three/fiber` | ^9.4.2 | React renderer for Three.js |
| `@react-three/drei` | ^10.7.7 | Helpers for React Three Fiber |
| `framer-motion` | ^12.23.25 | Animation library |
| `tailwindcss` | ^4 | Utility-first CSS framework |
| `lucide-react` | ^0.556.0 | Icon library |
| `react-hot-toast` | ^2.6.0 | Toast notifications |
| `@emailjs/browser` | ^4.4.1 | Contact form email delivery |

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| Background | `#080808` | Page background |
| Surface | `#090909` / `#0a0a0a` | Cards, panels |
| Border | `#1a1a1a` / `#1e1e1e` | Dividers, card borders |
| Primary | `#8b0000` | Accent, buttons, highlights |
| Primary Alt | `#c0392b` | Skill bar gradients |
| Text Light | `#f0ede8` | Primary text |
| Text Muted | `#555` / `#444` | Body copy |

### Typography
- **Display** — `Bebas Neue` (Google Fonts) — headings, large text
- **Monospace** — `Space Mono` (Google Fonts) — labels, body, code

## 🔐 Admin Access

1. The `AdminPanel` component is **imported but commented out** in `layout.js` — uncomment to activate
2. Manage all portfolio data via the context-based admin interface
3. All changes persist via browser **LocalStorage** under the `portfolioData` key

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deploy to Vercel

```bash
npx vercel
```

Or connect the GitHub repository to [vercel.com](https://vercel.com) for automatic deployments.

## 📝 License

This project is open source and available under the MIT License.

---

**Built with ❤️ by Muhammed Shawkath V I — Full Stack Developer | Kerala, India**
