import { HookCategory } from "@/lib/types";

interface CategoryFilterProps {
  categories: HookCategory[];
  active: HookCategory | null;
  onChange: (category: HookCategory | null) => void;
}

export function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
          active === null
            ? "bg-foreground text-background"
            : "border border-foreground/20 text-foreground/70 hover:border-foreground/40 hover:text-foreground"
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
            active === category
              ? "bg-foreground text-background"
              : "border border-foreground/20 text-foreground/70 hover:border-foreground/40 hover:text-foreground"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
