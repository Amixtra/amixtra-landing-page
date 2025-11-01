# Amixtra - Award-Winning Landing Page

A stunning, award-worthy landing page built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **GSAP animations**.

## 🎨 Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Advanced Animations**: GSAP with ScrollTrigger
- **Custom Cursor**: Interactive cursor with follower effect
- **Loading Animation**: Beautiful preloader with counter
- **Full-Screen Menu**: Animated navigation menu
- **Responsive Design**: Works perfectly on all devices
- **Organized Structure**: Clean file organization

## 📁 Project Structure

```
amixtra-landing/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── Companies.tsx
│   │   ├── About.tsx
│   │   ├── Product.tsx     # Algebrain showcase
│   │   ├── Team.tsx
│   │   ├── Gallery.tsx
│   │   ├── Blog.tsx
│   │   ├── FAQ.tsx
│   │   └── Footer.tsx
│   └── ui/                 # UI components
│       ├── Navbar.tsx
│       ├── Loader.tsx
│       └── Cursor.tsx
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── package.json

```

## 🚀 Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Sections

1. **Hero** - Animated title with floating elements
2. **Companies** - Infinite scrolling carousel
3. **About** - Interactive cards with image
4. **Product** - Algebrain AI product showcase with bento grid
5. **Team** - 5 team members with 3D effects
6. **Gallery** - Photo gallery with bento layout
7. **Blog** - Latest insights in bento cards
8. **FAQ** - Accordion-style questions
9. **Footer** - Professional footer

## 🎨 Design Features

- **Lato Font** - Black weight throughout
- **Black & White Theme** - Minimalist elegance
- **Bento Grid Layouts** - Modern card arrangements
- **3D Transforms** - Card tilt and rotation effects
- **Scroll Animations** - GSAP ScrollTrigger effects
- **Custom Cursor** - Desktop-only interactive cursor
- **Smooth Transitions** - Professional animations

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP + ScrollTrigger
- **Font**: Lato (Google Fonts)

## 📝 Customization

All content is easily customizable in the component files:
- Team members in `components/sections/Team.tsx`
- Blog posts in `components/sections/Blog.tsx`
- FAQ items in `components/sections/FAQ.tsx`
- Features in `components/sections/Product.tsx`

Enjoy building with Amixtra! 🎉
