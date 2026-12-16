# Repository Guidelines

## Project Overview

This repository is a React 19 single-page application built with Vite. `src/main.jsx` mounts the app with React Strict Mode, React Router, and Mantine's provider. `src/App.jsx` declares the top-level `/admin/*` route and the catch-all not-found page. The admin route tree and shared navigation shell are in `src/routes/admin-router/AdminRouter.jsx`.

## Project Structure

Keep page-level views in `src/pages/`, shared UI in `src/components/`, app shells/navigation in `src/layouts/`, reusable data and behavior in `src/hooks/`, route definitions in `src/routes/`, and shared icons/assets in `src/assets/`. Page-specific components should live under their page's `components/` folder; colocate CSS modules with their component. Global styles are `src/index.css` and `src/App.css`.

Current source tree (not every CSS module is listed):

```text
src/
├── App.jsx, App.css, index.css, main.jsx
├── assets/                 # shared SVGs and icon components
├── components/             # shared tables, buttons, cards, toggles, etc.
│   └── ui/                 # toast integration
├── hooks/                  # users, dropdown search, action-required data
├── layouts/
│   ├── navbar/              # desktop and mobile navigation
│   └── top-nav/
├── pages/
│   ├── Dashboard/           # dashboard and its charts/table variants
│   ├── account/
│   ├── finance/
│   ├── home/
│   ├── not-found-page/
│   ├── plans/
│   ├── requests/            # includes mobile table and skeleton components
│   ├── reviews/             # includes mobile table and skeleton components
│   ├── settings/
│   └── users/               # includes growth/distribution charts and tables
└── routes/
    └── admin-router/        # admin route tree and layout styles
```

When adding a page, create its view and colocated styles in a descriptive `src/pages/<page>/` directory, put page-only pieces beneath its `components/` directory, and register the route in the admin router. Promote a component to `src/components/` only when it is shared across pages. Keep this overview synchronized as folders and routes evolve.

Static files belong in `public/`; imported assets belong beside the code that uses them or in `src/assets/` when shared.

## Libraries

Runtime dependencies declared in `package.json`:

- Core and routing: `react`, `react-dom`, `react-router`.
- UI and styling: `@mantine/core`, `@mantine/carousel`, `@emotion/react`, `@emotion/styled`, `@mui/material`, `@mui/icons-material`, `@iconify/react`.
- Charts and motion: `echarts`, `motion`.
- Carousel: `embla-carousel`, `embla-carousel-react` (used with Mantine carousel).
- Drag and drop: `@dnd-kit/react`, `@dnd-kit/helpers`.
- Loading and notifications: `react-loading-skeleton`, `sonner`.

Development dependencies: `vite`, `@vitejs/plugin-react`, `oxlint`, `@types/react`, and `@types/react-dom`. Treat `package.json` as the source of truth and update this list whenever dependencies change. Prefer existing libraries and patterns before adding a dependency.

## Development Commands

Run these commands from the repository root:

- `npm install` installs dependencies. Use `npm ci` for a clean install from the lockfile.
- `npm run dev` starts the Vite development server with hot reload.
- `npm run lint` runs Oxlint.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the production build locally.

There is no test suite or test script configured currently. For code changes, run `npm run lint` and `npm run build` when practical; report any checks that could not be run.

## Coding Conventions

Use JavaScript ES modules and React function components. Follow the existing two-space indentation, omit semicolons, and use single-quoted strings and imports. Name components in PascalCase and variables and functions in camelCase. Use descriptive CSS module class names and keep styles close to their component. Follow existing routing and component patterns, and keep changes focused.

## Testing

Automated tests and coverage thresholds are not configured. If adding a test framework, add a documented script to `package.json` and place tests near the behavior they cover or in `src/__tests__/`. Verify user-facing changes in the Vite app when appropriate, and include screenshots for visual changes in pull requests.

## Commits and Pull Requests

Use concise imperative commit subjects, such as `Add account settings view`. Pull requests should describe the user-facing change, summarize important implementation choices, link related work when applicable, include screenshots for visual changes, and list the checks run with their results.

## Security and Configuration

Do not commit credentials, private keys, or local environment files. Keep dependencies reproducible by including intentional `package-lock.json` changes whenever dependencies change.
