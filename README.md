# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Features smooth animations with Framer Motion and a beautiful, professional design.

## 🚀 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth scrolling navigation and hover effects
- **Fast**: Built with Vite for lightning-fast development and builds
- **Accessible**: Semantic HTML and proper ARIA labels
- **SEO Ready**: Optimized meta tags and structure

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide React** - Beautiful icon library
- **PostCSS** - CSS processing

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd venkatesh-web
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🎨 Customization

### Personal Information
Update the following files with your personal information:

- `src/components/Hero.tsx` - Update name, title, and description
- `src/components/About.tsx` - Update bio, skills, and experience
- `src/components/Projects.tsx` - Add your projects with images and links
- `src/components/Contact.tsx` - Update contact information and social links
- `index.html` - Update meta tags and title

### Styling
- Colors: Modify the color palette in `tailwind.config.js`
- Fonts: Update font imports in `src/index.css`
- Components: Customize component styles using Tailwind classes

### Content
- Replace placeholder images with your actual project screenshots
- Update project descriptions and technologies
- Add your real contact information and social media links

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── App.tsx              # Main App component
├── main.tsx             # App entry point
└── index.css            # Global styles
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Other Platforms
The built files in the `dist` directory can be deployed to any static hosting service.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for beautiful icons
