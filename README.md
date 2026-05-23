# 🚀 Dynamic Portfolio Website

A fully dynamic, modern portfolio website built with Next.js, React, Three.js, and Tailwind CSS. Features include an AI sidekick assistant, 3D animated backgrounds, dark/light theme toggle, and a complete admin panel for content management.

## ✨ Features

### 🎨 Design & UI
- **Glassmorphism Effects** - Modern, premium glass-style UI components
- **Dark/Light Theme** - Seamless theme switching with smooth transitions
- **3D Animated Background** - Interactive Three.js background with particles and 3D models
- **Responsive Design** - Fully responsive across all devices
- **Smooth Animations** - Framer Motion powered animations throughout

### 🤖 AI Sidekick Assistant
- Interactive chat interface to help users navigate the website
- Predefined responses for common queries
- Quick navigation buttons
- Smooth animations and modern UI

### 🛠️ Admin Panel
- **Password Protected** - Secure admin access (default: admin123)
- **Full CRUD Operations** - Create, Read, Update, Delete all content
- **Manage All Sections**:
  - Hero section (title, subtitle, description, CTA)
  - Services (add/edit/delete services)
  - Experience (manage work history)
  - About (bio, skills)
  - Blog posts (create/edit/delete posts)
  - Contact information
- **Real-time Updates** - Changes reflect immediately
- **LocalStorage Persistence** - Data persists across sessions

### 📱 Sections
1. **Home/Hero** - Eye-catching hero section with gradient text
2. **Services** - Showcase your services with icons and descriptions
3. **Experience** - Timeline-style work experience display
4. **About** - Personal information and skills
5. **Blog** - Blog posts with categories and dates
6. **Contact** - Contact form with social media links

## 🗂️ Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout with providers
│   │   ├── page.js            # Main page component
│   │   └── globals.css        # Global styles & theme variables
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.js        # Hero section
│   │   │   ├── Services.js    # Services section
│   │   │   ├── Experience.js  # Experience section
│   │   │   ├── About.js       # About section
│   │   │   ├── Blog.js        # Blog section
│   │   │   └── Contact.js     # Contact section
│   │   ├── Navigation.js      # Navigation bar with theme toggle
│   │   ├── DynamicBackground.js # 3D animated background
│   │   ├── AISidekick.js      # AI chat assistant
│   │   └── AdminPanel.js      # Admin panel for content management
│   └── context/
│       ├── ThemeContext.js    # Theme management context
│       └── DataContext.js     # Data management context
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd portfolio-website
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

## 🔐 Admin Access

1. Click the **Settings** icon (orange/red button) in the top-right corner
2. Enter the admin password: `admin123`
3. You'll have access to the admin panel where you can:
   - Edit all content sections
   - Add/Edit/Delete services, experience, and blog posts
   - Update contact information
   - Modify hero section content

**Note:** You can change the password in `src/components/AdminPanel.js` (line with `password === 'admin123'`)

## 🎨 Customization

### Theme Colors
Edit theme colors in `src/app/globals.css`:
```css
:root {
  --primary: #6366f1;
  --secondary: #ec4899;
  --accent: #8b5cf6;
  /* ... more colors */
}
```

### Default Content
Modify initial data in `src/context/DataContext.js`:
```javascript
const initialData = {
  hero: { ... },
  services: [ ... ],
  // ... more sections
}
```

### 3D Background
Customize the 3D background in `src/components/DynamicBackground.js`:
- Change colors, sizes, and positions of 3D objects
- Adjust animation speeds
- Add/remove particles

## 📦 Technologies Used

- **Next.js 15** - React framework
- **React 19** - UI library
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

## 🌟 Key Features Explained

### Dynamic Background
The 3D background uses Three.js to render:
- Animated spheres with distortion effects
- Particle field with 1000+ particles
- Rotating torus knot wireframe
- Auto-rotating camera

### AI Sidekick
- Responds to keywords like "services", "contact", "about", etc.
- Provides quick navigation to sections
- Shows message history with timestamps
- Smooth animations on open/close

### Admin Panel
- Slide-in panel from the right
- Tab-based navigation for different sections
- Form validation
- Instant updates with toast notifications
- Responsive design for mobile editing

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using Next.js and React**
