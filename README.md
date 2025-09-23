# Dark Web Portfolio

## Project info

## Getting Started

Run the app locally in a few steps.

**Prerequisites**

- Node.js 18+ and npm installed — we recommend using nvm: [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

**Clone and install**

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install dependencies.
npm i
```

Using pnpm or yarn instead?

```sh
# pnpm
pnpm i

# yarn
yarn
```

**Start the dev server**

```sh
npm run dev
```

Then open the app in your browser:

- Default Vite URL: http://localhost:5173
- If 5173 is busy, Vite picks the next available port and prints it in the terminal.

Hot reload is enabled; edits under `src/` trigger instant updates.

## Available scripts

From `package.json`:

```sh
# Start development server
npm run dev

# Production build (outputs to dist/)
npm run build

# Development build (useful for debugging build issues)
npm run build:dev

# Preview the production build locally
npm run preview

# Lint the project
npm run lint
```

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

You can deploy this project to any static hosting or frontend platform:

- Vercel: zero-config for Vite/React. Push to GitHub and import the repo in Vercel.
- Netlify: use the Vite preset. Build command: `npm run build`, Publish directory: `dist`.
- GitHub Pages or any static host: run `npm run build` and upload the `dist/` folder.

## Custom domain

You can connect a custom domain using your hosting provider:

- Vercel/Netlify: add your domain in the project settings and follow DNS instructions.
- Other hosts: create an `A` or `CNAME` record pointing to your host, then configure the domain in the host’s dashboard.

Refer to your provider’s documentation for exact steps.

