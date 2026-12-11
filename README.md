# Pourya Mansouri — Portfolio

A modern personal portfolio for Pourya Mansouri, a computer science student at the Université de Haute-Alsace (UHA) interested in AI, web development, game development, and optimization.

The portfolio includes a responsive hero section, profile overview, project gallery, work experience timeline, education timeline, and direct links to LinkedIn, GitHub, and email.

## Portfolio Sections

- **About Me** — Introduction and social/contact links
- **Projects** — Project previews, descriptions, source code, and live demos
- **Work Experience** — Employment history grouped by establishment
- **Education** — Academic history grouped by institution
- **Responsive Navigation** — Desktop navigation and a mobile menu

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| Xenia | A full-stack social application inspired by Twitter and Threads, with posts, images, likes, comments, follows, and notifications. | [Live demo](https://xenia-virid.vercel.app/) · [Source](https://github.com/Pourixa/Xenia) |
| Whisp | A real-time messaging application with direct and group conversations, friend requests, image messages, and profile customization. | [Live demo](https://whisp-gray.vercel.app/) · [Source](https://github.com/Pourixa/Whisp) |
| CVBuilder | A React CV editor with instant document preview and print/PDF export support. | [Live demo](https://cv-designer-theta.vercel.app/) · [Source](https://github.com/Pourixa/CVBuilder) |
| Where's Waldo? | A visual search game with character matching and a scene-specific PostgreSQL leaderboard. | [Live demo](https://where-s-waldo-wheat.vercel.app/Vault-0) · [Source](https://github.com/Pourixa/Where-s-Waldo) |

## Built With

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- shadcn-style UI components
- Lucide React and React Icons
- Oxlint

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/Pourixa/Portfolio.git
cd Portfolio/client
npm install
npm run dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173`.

## Available Scripts

Run these commands from `client/`:

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create a production build
npm run lint      # Run Oxlint
npm run preview   # Preview the production build locally
```

## Customizing the Portfolio

Profile and portfolio content are centralized in `data/data.json`:

- `Config` — About text and contact links
- `Project` — Project names, descriptions, images, repositories, and demos
- `Activity` — Jobs and education entries
- `Establishment` — Organization and university details

Images used by the app are stored in `data/`:

- `data/me.jpg` — Portrait used in the hero section
- `data/logo.png` — Navigation logo

After changing JSON or image files, restart the Vite development server if it is already running.

## Project Structure

```text
Portfolio/
├── client/
│   ├── src/
│   │   ├── components/  # Portfolio sections and UI components
│   │   ├── lib/         # Shared utilities
│   │   ├── App.tsx      # Main application layout
│   │   └── main.tsx     # Application entry point
│   ├── package.json
│   └── vite.config.ts
└── data/
    ├── data.json        # Portfolio content
    ├── me.jpg           # Portrait image
    └── logo.png         # Portfolio logo
```

## Contact

- **Email:** [pourya.mansouri.hb@gmail.com](mailto:pourya.mansouri.hb@gmail.com)
- **LinkedIn:** [Pourya Mansouri](https://fr.linkedin.com/in/pourixa)
- **GitHub:** [@Pourixa](https://github.com/Pourixa)
