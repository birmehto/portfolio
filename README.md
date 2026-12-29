# bir.

Personal portfolio for **Bir Mehto** — built with **React 19**, **TypeScript**, **Three.js**, **React Router**, and **Vite**.

## Features

- Full-viewport scroll-choreographed **3D liquid-chrome torus-knot** with custom GLSL softbox reflections, live accent Fresnel glow, gyro rings, parallax particles, and click shockwave
- Two clean routes: focused `/` showcase and dedicated searchable/filterable `/projects` screen (`grid` / `list`)
- Image-free frosted typographic project cards & slide-over detail drawer (`Esc`, `←`, `→`)
- Working `⌘K` / `Ctrl+K` command palette, macOS-style magnification dock, dark/light circular View Transition wipe, live accent pigment switcher (syncing to the browser tab favicon), opt-in Web Audio ticks, and Konami code confetti burst
- SEO-ready (`robots.txt`, `sitemap.xml`, `site.webmanifest`, JSON-LD `Person` + `WebSite` schema, dynamic per-route meta/canonical tags, matching `og-image.png` & favicons)

## Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

```text
src/
├── components/
│   ├── three/      # ScrollScene3D (GLSL WebGL centerpiece)
│   └── ui/         # ProjectCard, ProjectDrawer, CommandPalette, FloatingDock, ConfettiBurst, ErrorBoundary
├── data/           # Projects, skill groups, contact links
├── pages/          # ProjectsPage (/projects)
├── types/          # TypeScript interfaces
├── utils/          # Opt-in Web Audio ticks
├── App.tsx         # Route shell, HomeScreen, theme/accent/meta sync
├── main.tsx        # Entry point
└── index.css       # Lean design system
```
