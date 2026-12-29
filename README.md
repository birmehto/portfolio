# Portfolio

Personal portfolio for **Bir Mehto** (Flutter Developer), built with **React 19**, **TypeScript**, **React Router**, and **Vite**.

## Stack

- **React 19** + **TypeScript**
- **Vite** for build tooling
- **React Router** for client-side routing (`/`, `/projects`, 404 fallback)
- **Formspree** (`@formspree/react`) for the contact form
- Interactive 3D Flutter emblem rendered on HTML5 `<canvas>`
- Deployed via **Vercel**

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── layout/     # Header, Footer
│   ├── sections/   # EmblemCanvas, ProjectGallery, ContactSection
│   └── ui/         # ErrorBoundary
├── data/           # Projects, skill groups, contact links
├── hooks/          # useDocumentTitle
├── pages/          # HomePage, ProjectsPage, NotFoundPage
├── types/          # TypeScript interfaces
├── engine.ts       # Interactive 3D Flutter emblem canvas engine
├── App.tsx         # Routing and layout shell
├── main.tsx        # App entry point
└── index.css       # Design system and responsive styles
```
