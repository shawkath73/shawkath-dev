# 📁 Complete Folder Structure

## Project Organization

```
portfolio-website/
│
├── 📁 node_modules/              # Dependencies (auto-generated)
│
├── 📁 public/                    # Static assets
│   └── (place images here)
│
├── 📁 src/                       # Source code
│   │
│   ├── 📁 app/                   # Next.js App Router
│   │   ├── 📄 layout.js          # Root layout with providers
│   │   ├── 📄 page.js            # Main homepage
│   │   ├── 📄 globals.css        # Global styles & CSS variables
│   │   └── 📄 favicon.ico        # Favicon
│   │
│   ├── 📁 components/            # React components
│   │   │
│   │   ├── 📁 sections/          # Page sections
│   │   │   ├── 📄 Hero.js        # Hero/Landing section
│   │   │   ├── 📄 Services.js    # Services showcase
│   │   │   ├── 📄 Experience.js  # Work experience timeline
│   │   │   ├── 📄 About.js       # About me section
│   │   │   ├── 📄 Blog.js        # Blog posts grid
│   │   │   └── 📄 Contact.js     # Contact form & info
│   │   │
│   │   ├── 📄 Navigation.js      # Top navigation bar
│   │   ├── 📄 DynamicBackground.js # 3D animated background
│   │   ├── 📄 AISidekick.js      # AI chat assistant
│   │   └── 📄 AdminPanel.js      # Admin content manager
│   │
│   └── 📁 context/               # React Context providers
│       ├── 📄 ThemeContext.js    # Dark/Light theme management
│       └── 📄 DataContext.js     # Portfolio data management
│
├── 📄 .eslintrc.json             # ESLint configuration
├── 📄 .gitignore                 # Git ignore rules
├── 📄 next.config.js             # Next.js configuration
├── 📄 package.json               # Dependencies & scripts
├── 📄 package-lock.json          # Locked dependencies
├── 📄 postcss.config.js          # PostCSS configuration
├── 📄 tailwind.config.js         # Tailwind CSS configuration
├── 📄 README.md                  # Project documentation
└── 📄 FOLDER_STRUCTURE.md        # This file
```

## 📋 File Descriptions

### Core App Files

| File | Purpose |
|------|---------|
| `src/app/layout.js` | Root layout wrapping all pages with ThemeProvider and DataProvider |
| `src/app/page.js` | Main homepage assembling all sections |
| `src/app/globals.css` | Global styles, CSS variables, theme colors, animations |

### Section Components

| Component | Description |
|-----------|-------------|
| `Hero.js` | Landing section with title, subtitle, CTA button |
| `Services.js` | Grid of service cards with icons |
| `Experience.js` | Timeline-style work experience |
| `About.js` | Personal bio, skills, and expertise |
| `Blog.js` | Blog posts in card layout |
| `Contact.js` | Contact form and social links |

### Feature Components

| Component | Description |
|-----------|-------------|
| `Navigation.js` | Sticky navigation with theme toggle |
| `DynamicBackground.js` | Three.js 3D animated background |
| `AISidekick.js` | Interactive AI chat assistant |
| `AdminPanel.js` | Full admin panel with CRUD operations |

### Context Providers

| Context | Purpose |
|---------|---------|
| `ThemeContext.js` | Manages dark/light theme state |
| `DataContext.js` | Manages all portfolio content with CRUD methods |

## 🎯 Component Hierarchy

```
RootLayout (layout.js)
├── ThemeProvider
│   └── DataProvider
│       └── Home (page.js)
│           ├── DynamicBackground
│           ├── Navigation
│           ├── Hero
│           ├── Services
│           ├── Experience
│           ├── About
│           ├── Blog
│           ├── Contact
│           ├── AISidekick
│           └── AdminPanel
```

## 🔄 Data Flow

```
User Interaction
      ↓
AdminPanel (Edit Content)
      ↓
DataContext (Update State)
      ↓
LocalStorage (Persist Data)
      ↓
Section Components (Display Updated Content)
```

## 🎨 Styling Architecture

```
globals.css
├── CSS Variables (Theme Colors)
├── Base Styles
├── Utility Classes (.glass, .gradient-text)
└── Animations (@keyframes)
      ↓
Tailwind CSS (Utility Classes)
      ↓
Component-level Styles
```

## 📦 Dependencies Structure

### Core
- next (Framework)
- react, react-dom (UI Library)

### 3D Graphics
- three (3D Engine)
- @react-three/fiber (React Renderer)
- @react-three/drei (Helpers)

### UI/UX
- framer-motion (Animations)
- lucide-react (Icons)
- react-hot-toast (Notifications)
- tailwindcss (Styling)

## 🚀 How to Navigate the Code

1. **Start with** `src/app/page.js` - See how everything comes together
2. **Check** `src/context/` - Understand state management
3. **Explore** `src/components/sections/` - See individual sections
4. **Customize** `src/app/globals.css` - Modify theme and colors
5. **Manage Content** via `AdminPanel.js` - Edit all content dynamically

## 💡 Tips for Customization

- **Colors**: Edit CSS variables in `globals.css`
- **Content**: Use Admin Panel or edit `DataContext.js`
- **Layout**: Modify section order in `page.js`
- **3D Effects**: Customize `DynamicBackground.js`
- **Animations**: Adjust Framer Motion props in components

---

This structure ensures:
✅ Clean separation of concerns
✅ Easy maintenance and updates
✅ Scalable architecture
✅ Reusable components
✅ Centralized state management
