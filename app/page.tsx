import { hooks, categories } from "@/lib/hooks-data";
import { HookGrid } from "@/components/hook-grid";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-foreground/10 px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            HookHub
          </h1>
          <p className="mt-1 text-sm text-foreground/60">
            Discover open-source hooks for Claude Code
          </p>
        </div>
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <HookGrid hooks={hooks} categories={categories} />
        </div>
      </main>

      <footer className="border-t border-foreground/10 px-6 py-6 sm:px-10">
        <div className="mx-auto max-w-6xl text-center text-sm text-foreground/40">
          HookHub — A curated directory of open-source Claude Code hooks
        </div>
      </footer>
    </div>
  );
}
