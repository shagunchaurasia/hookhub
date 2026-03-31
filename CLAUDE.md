# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

There are no tests configured yet.

## Architecture

This is a **Next.js 16.2.1** app using the App Router with **React 19** and **Tailwind CSS v4**.

**Key conventions:**

- All routes live under `app/` using the App Router file-system convention (`page.tsx`, `layout.tsx`, `loading.tsx`, etc.)
- Path alias `@/*` maps to the repo root (e.g. `@/app/...`, `@/components/...`)
- Tailwind v4 is configured via PostCSS (`@tailwindcss/postcss`); theme tokens are defined with `@theme inline` in `app/globals.css` — not in a `tailwind.config` file
- Fonts are loaded via `next/font/google` in `app/layout.tsx` and exposed as CSS variables (`--font-geist-sans`, `--font-geist-mono`)

**Important:** This project uses Next.js 16, which has breaking changes from earlier versions. Before writing any Next.js-specific code, check `node_modules/next/dist/docs/` for current APIs and conventions.
