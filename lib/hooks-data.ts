import { Hook, HookCategory } from "./types";

export const categories: HookCategory[] = [
  "Code Quality",
  "Security",
  "Notifications",
  "Developer Experience",
  "CI/CD",
];

export const hooks: Hook[] = [
  // Code Quality
  {
    id: "claude-format-hook",
    name: "Multi-language Auto-formatter",
    category: "Code Quality",
    description:
      "Auto-formats JS/TS (Biome/Prettier), Python (Ruff), Go (goimports + gofmt), Kotlin (ktlint), and Markdown whenever Claude edits a file.",
    repoUrl: "https://github.com/ryanlewis/claude-format-hook",
  },
  {
    id: "claudekit-typecheck-changed",
    name: "Typecheck Changed Files",
    category: "Code Quality",
    description:
      "Runs TypeScript validation only on the files Claude modified, giving fast feedback without a full project rebuild.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-lint-changed",
    name: "Lint Changed Files",
    category: "Code Quality",
    description:
      "Runs Biome or ESLint on only the files Claude edited, so linting stays fast regardless of project size.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-check-comment-replacement",
    name: "Comment Replacement Detector",
    category: "Code Quality",
    description:
      "Detects when Claude lazily replaces real code with placeholder comments like '// ... rest of implementation here'.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-check-any",
    name: "TypeScript any Blocker",
    category: "Code Quality",
    description:
      "Blocks usage of the any type in TypeScript changes Claude makes, enforcing stricter type safety across the codebase.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },

  // Security
  {
    id: "claudekit-file-guard",
    name: "File Guard",
    category: "Security",
    description:
      "Prevents Claude from reading or modifying .env files, credentials, and key files using configurable ignore-file patterns.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claude-code-permissions-hook",
    name: "Permissions Hook",
    category: "Security",
    description:
      "TOML-configured allow/deny rules with regex pattern matching for fine-grained tool permission control, with JSON audit logs of every decision.",
    repoUrl: "https://github.com/kornysietsma/claude-code-permissions-hook",
  },
  {
    id: "trailofbits-direct-push-prevention",
    name: "Direct Push Prevention",
    category: "Security",
    description:
      "Blocks Claude from pushing directly to main or master branches, enforcing a feature branch workflow for all changes.",
    repoUrl: "https://github.com/trailofbits/claude-code-config",
  },
  {
    id: "disler-dangerous-command-blocker",
    name: "Dangerous Command Blocker",
    category: "Security",
    description:
      "Intercepts PreToolUse events to block rm -rf and access to sensitive files before any destructive command executes.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },

  // Notifications
  {
    id: "claude-code-notification",
    name: "Desktop Notification",
    category: "Notifications",
    description:
      "Lightweight Rust CLI that sends native macOS, Windows, and Linux desktop notifications with customizable system sounds for any Claude Code event.",
    repoUrl: "https://github.com/wyattjoh/claude-code-notification",
  },
  {
    id: "code-notify",
    name: "Code Notify",
    category: "Notifications",
    description:
      "Cross-platform notifications via Homebrew/npm supporting Stop and Notification events, with voice announcements and macOS click-through controls.",
    repoUrl: "https://github.com/mylee04/code-notify",
  },
  {
    id: "disler-tts-stop-announcer",
    name: "TTS Stop Announcer",
    category: "Notifications",
    description:
      "Generates AI-powered completion messages with text-to-speech audio when Claude finishes a session, so you can step away confidently.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },

  // Developer Experience
  {
    id: "claudekit-codebase-map",
    name: "Codebase Map Injector",
    category: "Developer Experience",
    description:
      "Injects invisible project structure context once per session on the first prompt so Claude always knows the full directory layout.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-thinking-level",
    name: "Thinking Level Booster",
    category: "Developer Experience",
    description:
      "Injects reasoning-enhancement keywords into prompts via UserPromptSubmit to increase Claude's deliberation depth on complex tasks.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-create-checkpoint",
    name: "Auto Git Checkpoint",
    category: "Developer Experience",
    description:
      "Automatically creates a git checkpoint commit at the end of every Claude session, giving you a recovery point for every session's work.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "cc-tools-statusline",
    name: "Rich Status Line",
    category: "Developer Experience",
    description:
      "Go-based hook that renders a rich status line showing model, token cost, git branch, and environment context with color-coded token usage.",
    repoUrl: "https://github.com/Veraticus/cc-tools",
  },
  {
    id: "disler-precompact-backup",
    name: "PreCompact Transcript Backup",
    category: "Developer Experience",
    description:
      "Backs up the full conversation transcript to disk before Claude compacts the context window, so no important decisions are lost.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },

  // CI/CD
  {
    id: "claudekit-test-changed",
    name: "Test Changed Files",
    category: "CI/CD",
    description:
      "Runs the tests associated with files Claude just modified after every PostToolUse event, catching regressions immediately.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "claudekit-check-todos",
    name: "Todo Completion Validator",
    category: "CI/CD",
    description:
      "Validates that Claude actually completed all tasks in its todo list before ending a session, preventing half-finished work.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "disler-multi-agent-observability",
    name: "Multi-Agent Observability",
    category: "CI/CD",
    description:
      "Captures all 12 hook event types and streams them to a local Vue dashboard over WebSocket, backed by SQLite for full agent observability.",
    repoUrl: "https://github.com/disler/claude-code-hooks-multi-agent-observability",
  },
];
