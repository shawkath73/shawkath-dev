# 🎯 Shawkath Portfolio — Quick Start Guide

## ✅ What You Have

A production-ready, multi-page personal portfolio for **Muhammed Shawkath V I** — Full Stack Developer from Kerala, India.

### 🌟 Pages & Sections

| Page | Route | Key Content |
|------|-------|-------------|
| Homepage | `/` | Loader, Ticker, Hero (portrait + tagline), Tech Stack, Connect Strip |
| About | `/about` | Bio, Skills, Education, Experience timeline |
| Projects | `/projects` | Filterable project cards with tech tags + GitHub/live links |
| Articles | `/blog` | Blog post listing with category filter |
| Blog Post | `/blog/[slug]` | Individual post with full content |
| Contact | `/contact` | EmailJS contact form + social media links |

### 🧭 Navigation

- **DockNav** — Fixed pill dock at the bottom of every page (like macOS Dock)
- **FloatingNavbar** — Fixed top bar with logo, nav links, "Hire Me" CTA, mobile menu, and scroll progress indicator

### 🎨 Design Language

- **Brutalist dark** — `#080808` background, `#8b0000` dark red accents, `#f0ede8` off-white text
- **Fonts** — Bebas Neue (display) + Space Mono (monospace/body)
- **Animations** — Framer Motion throughout; Three.js animated background available via `DynamicBackground.js`

---

## 🚀 Running the Website

```bash
# Navigate to the project folder
cd shawkath-dev

# Install dependencies (only needed once)
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Common Tasks

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npx vercel
```
Or connect the GitHub repo at [vercel.com](https://vercel.com) for automatic CI/CD.

### Clear Cache (if errors occur)
```powershell
Remove-Item -Recurse -Force .next
npm install
npm run dev
```

---

## ✏️ Customizing Content

### Option A — Edit `DataContext.js` directly
Open `src/context/DataContext.js` and modify the `initialData` object at the top.

> **Note:** `localStorage` takes priority over `initialData`. To pick up changes, clear the `portfolioData` key in DevTools → Application → Local Storage, then refresh.

### Option B — Admin Panel (in-browser)
1. Uncomment `AdminPanel` in `src/app/layout.js`:
   ```js
   import AdminPanel from "@/components/AdminPanel";
   // ...
   <AdminPanel />
   ```
2. Open [http://localhost:3000](http://localhost:3000)
3. Use the panel to edit all content via the UI

### Resetting to Default Content
1. Open browser DevTools (`F12`)
2. Go to **Application → Local Storage → http://localhost:3000**
3. Delete the `portfolioData` key
4. Refresh the page

---

## 🎨 Customization Guide

### Changing Colors
Edit CSS variables at the top of `src/app/globals.css`:
```css
:root {
  --primary: #8b0000;    /* Dark red accent */
  --bg: #080808;         /* Page background */
  --text: #f0ede8;       /* Primary text */
}
```

### Changing the Hero Portrait
Replace `public/hero-portrait.jpeg` with your own image (keep the same filename or update the `src` prop in `page.js`).

### Editing Navigation Links
Both navigations share the same routes. Update the arrays in:
- `src/components/DockNav.js` → `LINKS` array
- `src/components/FloatingNavbar.js` → `links` array

### Editing the Ticker Strip
Find the `items` array inside the `Ticker` function in `src/app/page.js`:
```js
const items = ["Full-Stack Developer", "Open to Work", "Based in Kerala, India", ...];
```

### Customizing the 3D Background
Edit `src/components/DynamicBackground.js` — change geometry, colors, or animation speeds.

### Updating the Resume Link
Find the `<a>` tag in `page.js` pointing to Google Drive and update the `href`:
```js
<a href="YOUR_RESUME_LINK" ...>Resume</a>
```

---

## 📦 Project Structure (Quick View)

```
shawkath-dev/
├── src/
│   ├── app/
│   │   ├── layout.js            ← Root layout (DataProvider, DockNav, Footer)
│   │   ├── page.js              ← Homepage
│   │   ├── globals.css          ← Global styles
│   │   ├── about/page.js        ← /about
│   │   ├── projects/page.js     ← /projects
│   │   ├── blog/page.js         ← /blog
│   │   ├── blog/[slug]/page.js  ← /blog/:slug
│   │   └── contact/page.js      ← /contact
│   ├── components/
│   │   ├── DockNav.js           ← Bottom dock nav
│   │   ├── FloatingNavbar.js    ← Top floating navbar
│   │   ├── Footer.js            ← Site footer
│   │   ├── DynamicBackground.js ← Three.js background
│   │   └── AdminPanel.js        ← Admin content manager
│   └── context/
│       └── DataContext.js       ← All portfolio data + CRUD
├── public/
│   └── hero-portrait.jpeg
└── package.json
```

---

## 🐛 Troubleshooting

| Problem | Fix |
|---------|-----|
| Page shows stale content | Clear `portfolioData` from `localStorage` (DevTools → Application) |
| 3D background not visible | `DynamicBackground` must be rendered manually in a page/layout |
| Contact form not sending | Set your EmailJS `serviceId`, `templateId`, and `publicKey` in `contact/page.js` |
| Build fails | Run `Remove-Item -Recurse -Force .next` then `npm run build` |
| Module not found | Run `npm install` — a dependency may be missing |
| Port 3000 in use | Run `npx next dev -p 3001` to use a different port |

---

**Enjoy your portfolio! 🚀 — Muhammed Shawkath V I**
