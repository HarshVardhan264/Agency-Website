# Soixante Douze - Creative Agency Website

A modern, animated creative agency website built with React, Vite, and GSAP. Inspired by the portfolio of a premium design and branding agency.

## Features

- **Smooth Animations**: Built with GSAP and ScrollTrigger for impressive scroll-based animations
- **Fast Development**: Vite for lightning-fast HMR and build times
- **Responsive Design**: Tailwind CSS for mobile-first responsive design
- **Dynamic Components**: Reusable React components for projects, navigation, and hero sections
- **Video Integration**: Embedded video backgrounds for immersive hero sections

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **GSAP** - Animation library with ScrollTrigger plugin
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing

## Project Structure

```
src/
├── pages/
│   ├── Home.jsx           # Landing page with hero section
│   ├── Projects.jsx       # Portfolio projects gallery
│   └── Agence.jsx         # Agency/About page with team member carousel
├── components/
│   ├── home/
│   │   ├── HomeHerotext.jsx    # Hero text section
│   │   ├── HomeBottomText.jsx  # CTA buttons
│   │   └── Video.jsx           # Video component
│   ├── projects/
│   │   └── ProjectCard.jsx     # Individual project card
│   ├── Navigation/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   └── FullScreenNav.jsx   # Full-screen navigation menu
│   ├── common/
│   │   └── Stairs.jsx          # Common stair animation component
│   ├── agence/                 # Agency page components
│   └── context/
│       └── NavContext.jsx      # Navigation context provider
├── assets/                # Images and static assets
├── App.jsx               # Main app component
├── main.jsx              # React entry point
└── index.css             # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create an optimized production build:

```bash
npm run build
```

### Preview

Preview the production build locally:

```bash
npm run preview
```

## Key Components

### Pages

- **Home**: Landing page with hero text animation and video background
- **Projects**: Scrollable gallery of project case studies with GSAP animations
- **Agence**: Team member showcase with dynamic image carousel on scroll

### Animations

- Scroll-triggered animations using GSAP ScrollTrigger
- Smooth image transitions in the Agence page based on scroll progress
- Staggered animations for project cards
- Hover effects on navigation and CTA buttons

## Fonts

The project uses custom fonts defined in `public/fonts/`. Font families are referenced as `font1`, `font2`, etc., in Tailwind CSS configuration.

## ESLint Configuration

The project includes ESLint for code quality. Run:

```bash
npm run lint
```

## Browser Support

Modern browsers with ES6 support (Chrome, Firefox, Safari, Edge)

## License

This project is a practice/portfolio project.
