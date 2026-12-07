
# Trivedi Rudra — Developer Portfolio

A personal developer portfolio built with React and Vite, featuring a dark visual theme, responsive layouts, and an interactive API-inspired interface.

## Tech Stack

- React 19
- JavaScript (JSX)
- Vite
- Tailwind CSS 4
- Motion for React
- Three.js and React Three Fiber for the lazy-loaded desktop hero scene
- Schibsted Grotesk
- JetBrains Mono
- Theme-aware CSS transitions, viewport reveals and reduced-motion support

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Rudratri999/portfolio.git
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The generated files are placed in the `dist` directory.

## Project Structure

```text
src/
├── components/
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Endpoint.jsx
│   ├── Experience.jsx
│   ├── Hero.jsx
│   ├── HeroScene.jsx
│   ├── JsonView.jsx
│   ├── MethodBadge.jsx
│   ├── Projects.jsx
│   ├── Reveal.jsx
│   ├── Sidebar.jsx
│   ├── Skills.jsx
│   ├── Tags.jsx
│   ├── ThemeSwitcher.jsx
│   └── usePrefersReducedMotion.js
├── data/
│   └── portfolio.js
├── App.jsx
├── index.css
└── main.jsx

public/
├── favicon.svg
└── Trivedi-Rudra-Resume.pdf
```

## Customize Your Portfolio

Most portfolio content is centralised in:

```text
src/data/portfolio.js
```

Update this file to change:

- Personal information and introduction
- Email, phone and social profiles
- Internship experience
- Projects and their descriptions
- Technology stacks and skills
- Education and coursework

### Update Your Resume

Replace the PDF inside `public/` while keeping the filename:

```text
Trivedi-Rudra-Resume.pdf
```

If you change the filename, update `resumeFile` in `portfolio.js`.

### Customize the Design

Global styling and theme variables:

```text
src/index.css
```

Individual section layouts and interactions:

```text
src/components/
```

The hero's procedural 3D scene is loaded only on desktop when reduced motion is
not enabled. Mobile, reduced-motion and WebGL-unavailable experiences use a
lightweight CSS illustration instead.

## Deployment

This project can be deployed using:

- Vercel
- Netlify
- GitHub Pages

Use the following build command:

```bash
npm run build
```

Set the output directory to:

```text
dist
```

## License

This project is a personal portfolio. Feel free to explore the implementation and use it as inspiration.
