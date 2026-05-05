# Portfolio & Travel Adventures Website

A modern, responsive portfolio and travel blog website built with Next.js, React, and Tailwind CSS.

## Features

- 🎨 **Modern Design** - Beautiful gradient backgrounds and smooth animations
- 📱 **Responsive** - Mobile-first design that works on all devices
- 🚀 **Fast Performance** - Built with Next.js for optimal speed
- 📂 **Portfolio Section** - Showcase your projects with descriptions and tech stacks
- 🌍 **Travel Section** - Share your adventures with image galleries and descriptions
- 📧 **Contact Form** - Get in touch with visitors
- 🎯 **SEO Ready** - Optimized for search engines

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Package Manager:** npm

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/angcograchel-png/angcograchel.git
cd angcograchel
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
angcograchel/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   └── components/
│       ├── Header.tsx          # Navigation header
│       ├── Hero.tsx            # Hero section
│       ├── Portfolio.tsx       # Portfolio projects
│       ├── Travel.tsx          # Travel adventures
│       ├── Contact.tsx         # Contact form
│       └── Footer.tsx          # Footer
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## Customization

### Update Your Information

1. **Header & Footer:** Edit `src/components/Header.tsx` and `src/components/Footer.tsx`
2. **Hero Section:** Update intro text in `src/components/Hero.tsx`
3. **Portfolio Projects:** Modify projects array in `src/components/Portfolio.tsx`
4. **Travel Adventures:** Edit adventures in `src/components/Travel.tsx`
5. **Contact Form:** Customize in `src/components/Contact.tsx`

### Change Colors

Edit the color theme in `tailwind.config.ts`:
```typescript
colors: {
  primary: '#1a365d',    // Main color
  secondary: '#2d5a8c',  // Secondary color
  accent: '#f97316',     // Accent color
}
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Vercel automatically deploys on every push

### GitHub Pages

1. Update `next.config.js` to export static HTML
2. Run `npm run build`
3. Push the `out` directory to GitHub Pages

### Other Platforms

Supported on: Netlify, Firebase, AWS Amplify, and more!

## License

This project is open source and available under the MIT License.

## Contact

Have questions? Feel free to reach out:
- GitHub: [@angcograchel-png](https://github.com/angcograchel-png)
- Email: angcograchel@gmail.com

---

Happy building! 🚀
