# Modern Portfolio Website

A beautiful, responsive portfolio website built with Next.js 15, TypeScript, Tailwind CSS v4, and modern web technologies.

![Portfolio Preview](https://via.placeholder.com/1200x600/3B82F6/FFFFFF?text=Portfolio+Preview)

## ✨ Features

- 🎨 **Modern Design** - Clean, professional UI with smooth animations
- 🌙 **Dark Mode** - Seamless theme switching with system preference detection
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Optimized with Next.js 15 App Router
- 🎭 **Smooth Animations** - Powered by Framer Motion
- 📊 **Project Showcase** - Dynamic project pages with filtering
- 💼 **About Section** - Experience timeline and background
- 🛠️ **Skills Section** - Visual skill levels with progress bars
- 📬 **Contact Form** - Working contact form with validation
- ♿ **Accessible** - WCAG compliant components

## 🚀 Tech Stack

### Core
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **React 19** - Latest React features

### UI & Animations
- **shadcn/ui** - Beautiful, accessible component library
- **Framer Motion** - Production-ready animations
- **Lucide React** - Modern icon library
- **next-themes** - Dark mode support

### Forms & Validation
- **React Hook Form** - Performant form handling
- **Zod** - TypeScript-first schema validation

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page with all sections
│   ├── globals.css             # Global styles & design tokens
│   └── projects/
│       └── [slug]/
│           └── page.tsx        # Dynamic project detail pages
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   └── ScrollProgress.tsx  # Scroll progress indicator
│   ├── sections/
│   │   ├── Hero.tsx            # Hero section with CTA
│   │   ├── About.tsx           # About & experience
│   │   ├── Projects.tsx        # Project showcase
│   │   ├── Skills.tsx          # Skills with progress bars
│   │   └── Contact.tsx         # Contact form
│   ├── ui/                     # shadcn/ui components
│   ├── AnimatedSection.tsx     # Animation wrapper
│   ├── PageLoader.tsx          # Loading screen
│   ├── ProjectCard.tsx         # Project card component
│   ├── theme-provider.tsx      # Theme context provider
│   └── theme-toggle.tsx        # Dark mode toggle
├── lib/
│   ├── data.ts                 # Portfolio data (projects, skills, etc.)
│   ├── types.ts                # TypeScript interfaces
│   └── utils.ts                # Utility functions
├── hooks/
│   ├── use-toast.ts            # Toast notifications hook
│   └── use-scroll-progress.ts  # Scroll progress hook
└── public/
    └── projects/               # Project images & assets
```

## 🎯 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### 1. Personal Information

Edit `lib/data.ts` to update your personal information:

```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  // ... more fields
}
```

### 2. Projects

Add your projects in `lib/data.ts`:

```typescript
export const projects: Project[] = [
  {
    id: "project-slug",
    title: "Project Title",
    description: "Short description",
    // ... more fields
  }
]
```

Add project images to `public/projects/` directory.

### 3. Skills

Update your skills in `lib/data.ts`:

```typescript
export const skills: Skill[] = [
  { name: "React", level: 95, category: "Frontend" },
  // ... more skills
]
```

### 4. Experience

Add your work experience in `lib/data.ts`:

```typescript
export const experiences: Experience[] = [
  {
    title: "Job Title",
    company: "Company Name",
    period: "2023 - Present",
    description: "Job description",
  }
]
```

### 5. Colors & Theme

Modify the color scheme in `app/globals.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 262.1 83.3% 57.8%;
  --accent: 142.1 76.2% 36.3%;
}
```

### 6. Fonts

Change fonts in `app/layout.tsx`:

```typescript
import { Geist, Geist_Mono, Inter } from "next/font/google";
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚢 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Deploy!

### Other Platforms

- **Netlify**: Connect your GitHub repo
- **AWS Amplify**: Deploy via AWS Console
- **Docker**: Build and deploy using Docker

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors

**Light Mode:**
- Primary: #3B82F6 (Blue)
- Secondary: #8B5CF6 (Purple)
- Accent: #10B981 (Green)

**Dark Mode:**
- Automatically adjusts for optimal contrast

### Typography

- **Headings:** Geist Sans / Inter
- **Body:** Inter
- **Code:** JetBrains Mono

### Spacing

- Base unit: 4px
- Container max-width: 1200px
- Section padding: 5rem (mobile: 3rem)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is [MIT](LICENSE) licensed.

## 👤 Author

**Your Name**

- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [@yourusername](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

⭐ Star this repo if you find it helpful!
