# Repository Guidelines

## Project Structure

This repository is a React 19 single-page application built with Vite. The app entry point is `src/main.jsx`, which mounts `src/App.jsx` inside `BrowserRouter`. `App.jsx` defines the top-level routes: admin pages are under `/admin/*`, and unmatched paths use the not-found page.

Organize page views in `src/pages/`, shared interface elements in `src/components/`, application shells in `src/layouts/`, reusable behavior in `src/hooks/`, and route configuration in `src/routes/`. Keep global styles in `src/index.css`, app-wide styles in `src/App.css`, and component or page styles in colocated CSS modules. Put static files in `public/` and imported assets alongside the code that uses them or in `src/assets/` when shared. There is no test suite configured currently.

## Development Commands

Run these commands from the repository root:

- `npm install` installs dependencies. Use `npm ci` for a clean install from the lockfile.
- `npm run dev` starts the Vite development server with hot reload.
- `npm run lint` runs Oxlint.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the production build locally.

There is no test script in `package.json`. For code changes, run `npm run lint` and `npm run build` when practical; report any checks that could not be run.

## Coding Conventions

Use JavaScript ES modules and React function components. Follow the existing two-space indentation, omit semicolons, and use single-quoted strings and imports. Name components in PascalCase and variables and functions in camelCase. Use descriptive CSS module class names and keep styles close to their component. Follow existing routing and component patterns, and keep changes focused.

## Testing

Automated tests and coverage thresholds are not configured. If adding a test framework, add a documented script to `package.json` and place tests near the behavior they cover or in `src/__tests__/`. Verify user-facing changes in the Vite app when appropriate, and include screenshots for visual changes in pull requests.

## Commits and Pull Requests

Use concise imperative commit subjects, such as `Add account settings view`. Pull requests should describe the user-facing change, summarize important implementation choices, link related work when applicable, include screenshots for visual changes, and list the checks run with their results.

## Security and Configuration

Do not commit credentials, private keys, or local environment files. Keep dependencies reproducible by including intentional `package-lock.json` changes whenever dependencies change.
