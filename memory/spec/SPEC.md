# HookHub — MVP Specification

## Overview

HookHub is a web app for browsing and discovering open-source Claude Code hooks. The MVP is display-only: a curated collection of hooks shown in a filterable, searchable grid. No user accounts, no submissions, no API, no database.

## What Are Claude Code Hooks?

Claude Code hooks are user-defined automations that execute at specific points in Claude Code's lifecycle. They provide deterministic control over Claude Code's behavior — ensuring certain actions always happen rather than relying on the AI to choose to run them.

### Hook Types

| Type | Description |
|------|-------------|
| **Command** | Execute shell scripts; receive JSON on stdin, return output via exit codes/stdout |
| **HTTP** | POST event data to a webhook URL for external processing |
| **Prompt** | Send input to a Claude model for single-turn evaluation |
| **Agent** | Spawn a subagent with full tool access for multi-turn verification |

### Hook Event Types

Hooks can fire at these lifecycle points:

- **PreToolUse** — Before tool execution (can block the action)
- **PostToolUse** — After successful tool execution
- **Stop** — When Claude finishes responding
- **SessionStart / SessionEnd** — Session lifecycle
- **Notification** — System notification sent to user
- **FileChanged** — A watched file changes on disk
- **PermissionRequest** — Permission dialog is about to appear
- **UserPromptSubmit** — Before Claude processes user input
- **SubagentStart / SubagentStop** — Subagent lifecycle
- And more (ConfigChange, CwdChanged, PreCompact, PostCompact, etc.)

### Common Use Cases

- Auto-formatting code after edits (Prettier/ESLint on PostToolUse)
- Blocking edits to protected files (.env, lock files)
- Desktop notifications when Claude needs input
- Audit logging of configuration changes
- Bash command validation before execution
- Auto-approving specific permissions
- Environment variable reloading on file changes
- Running tests after code changes

---

## Data Model

Each hook in HookHub has the following properties:

```ts
type HookCategory =
  | "Code Quality"
  | "Security"
  | "Notifications"
  | "Developer Experience"
  | "CI/CD";

interface Hook {
  id: string;           // kebab-case slug, unique key (e.g. "auto-format-on-save")
  name: string;         // human-readable name (e.g. "Auto-Format on Save")
  category: HookCategory;
  description: string;  // 1-2 sentences explaining what the hook does
  repoUrl: string;      // full GitHub URL to the hook's repository
}
```

### Categories

| Category | Description | Example Hooks |
|----------|-------------|---------------|
| **Code Quality** | Formatting, linting, code standards | Auto-format on save, lint enforcement |
| **Security** | File protection, command validation, auditing | Protected file guard, bash command validator |
| **Notifications** | Alerts and status updates | Desktop notifications, Slack alerts |
| **Developer Experience** | Workflow improvements, environment setup | Env reloading, auto-commit messages |
| **CI/CD** | Build, test, and deployment automation | Auto-run tests, build validation |

---

## Static Data

For the MVP, all hook data is stored as a static TypeScript file (`lib/hooks-data.ts`). No database or API is involved. The file exports:

1. A typed array of ~15-20 seed hooks (at least 3 per category)
2. A `categories` array for the filter UI

---

## Pages & Layout

### Single Page App

The MVP has one page: the home page at `/`.

### Page Structure

```
┌─────────────────────────────────────────────┐
│                                             │
│  HookHub                                    │
│  Discover open-source hooks for Claude Code │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  [🔍 Search hooks...]                       │
│                                             │
│  [All] [Code Quality] [Security]            │
│  [Notifications] [Dev Experience] [CI/CD]   │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ │
│  │ Hook Name │ │ Hook Name │ │ Hook Name │ │
│  │ [Badge]   │ │ [Badge]   │ │ [Badge]   │ │
│  │ Desc...   │ │ Desc...   │ │ Desc...   │ │
│  │       ↗   │ │       ↗   │ │       ↗   │ │
│  └───────────┘ └───────────┘ └───────────┘ │
│                                             │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ │
│  │ Hook Name │ │ Hook Name │ │ Hook Name │ │
│  │ [Badge]   │ │ [Badge]   │ │ [Badge]   │ │
│  │ Desc...   │ │ Desc...   │ │ Desc...   │ │
│  │       ↗   │ │       ↗   │ │       ↗   │ │
│  └───────────┘ └───────────┘ └───────────┘ │
│                                             │
├─────────────────────────────────────────────┤
│  Footer                                     │
└─────────────────────────────────────────────┘
```

---

## Components

### Component Architecture

```
app/page.tsx (Server Component)
  ├── Header (title + tagline)
  ├── HookGrid (Client Component — "use client")
  │     ├── SearchBar (controlled input)
  │     ├── CategoryFilter (pill buttons)
  │     └── Grid of HookCards
  │           └── HookCard
  │                 └── CategoryBadge (colored pill)
  └── Footer
```

### HookGrid (`components/hook-grid.tsx`)

The single Client Component. Owns all interactive state:

- **`searchQuery: string`** — bound to search input, defaults to `""`
- **`activeCategory: HookCategory | null`** — `null` means "All"

Filtering logic (computed on render, no memoization needed for ~20 items):

```ts
const filtered = hooks.filter((hook) => {
  const matchesCategory = !activeCategory || hook.category === activeCategory;
  const matchesSearch =
    !searchQuery ||
    hook.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hook.description.toLowerCase().includes(searchQuery.toLowerCase());
  return matchesCategory && matchesSearch;
});
```

### SearchBar (`components/search-bar.tsx`)

- Controlled `<input type="search">` with placeholder "Search hooks..."
- Magnifying glass icon on the left
- Rounded, subtle border, focus ring
- `w-full sm:max-w-sm`
- No debouncing needed for small dataset

### CategoryFilter (`components/category-filter.tsx`)

- Row of pill buttons: "All" + one per category
- **Active state**: solid fill (`bg-foreground text-background`)
- **Inactive state**: border only (`border border-foreground/20 text-foreground/70`)
- Wraps on small screens: `flex flex-wrap gap-2`

### HookCard (`components/hook-card.tsx`)

- Entire card is an `<a>` tag linking to `repoUrl` (opens in new tab)
- Shows: hook name (bold), category badge, description, external link icon
- Hover: border color change + subtle shadow + title underline
- Rounded corners, padding, border

### CategoryBadge (`components/category-badge.tsx`)

- Small colored pill mapping each category to a distinct color:

| Category | Light Mode | Dark Mode |
|----------|-----------|-----------|
| Code Quality | `bg-blue-100 text-blue-800` | `bg-blue-900/30 text-blue-300` |
| Security | `bg-red-100 text-red-800` | `bg-red-900/30 text-red-300` |
| Notifications | `bg-amber-100 text-amber-800` | `bg-amber-900/30 text-amber-300` |
| Developer Experience | `bg-emerald-100 text-emerald-800` | `bg-emerald-900/30 text-emerald-300` |
| CI/CD | `bg-purple-100 text-purple-800` | `bg-purple-900/30 text-purple-300` |

- Styled: `inline-block rounded-full px-2.5 py-0.5 text-xs font-medium`

---

## Responsive Design

| Breakpoint | Grid Columns | Search + Filter Layout |
|------------|-------------|----------------------|
| Mobile (< 640px) | 1 column | Stacked vertically |
| Tablet (640-1023px) | 2 columns | Side by side |
| Desktop (1024px+) | 3 columns | Side by side |

---

## Dark Mode

Follows system preference via `prefers-color-scheme` media query (already configured in the project). All colors use Tailwind `dark:` variants. No manual toggle in MVP.

---

## Empty State

When search + filter combination yields zero results, display a centered message:

> "No hooks found. Try adjusting your search or filters."

With a muted icon above it.

---

## File Structure

### New Files

```
lib/
  types.ts              # Hook and HookCategory types
  hooks-data.ts         # Static seed data (~15-20 hooks)
components/
  hook-grid.tsx         # Client Component: grid + search + filter state
  hook-card.tsx         # Single hook card
  category-badge.tsx    # Colored category pill
  search-bar.tsx        # Search input
  category-filter.tsx   # Category filter buttons
```

### Modified Files

```
app/page.tsx            # Replace boilerplate with HookHub main page
app/layout.tsx          # Update metadata (title, description)
```

---

## What the MVP Intentionally Excludes

- No routing beyond the home page (no `/hooks/[id]` detail pages)
- No user accounts, authentication, or hook submissions
- No API routes or database
- No animation library (CSS transitions only)
- No state management library (`useState` is sufficient)
- No URL-synced query params for search/filter (v2 enhancement)
- No pagination (unnecessary for ~20 items)
- No server-side search or filtering

---

## Verification Checklist

1. `npm run dev` — page loads at localhost:3000
2. Grid displays all hooks, responsive at 3 breakpoints
3. Search filters hooks by name and description
4. Category pills filter hooks by category
5. Search + category filter work together
6. Dark mode adapts with system preference
7. Clicking a card opens the GitHub repo in a new tab
8. Empty state appears when no hooks match filters
9. `npm run build` — production build succeeds
10. `npm run lint` — no lint errors
