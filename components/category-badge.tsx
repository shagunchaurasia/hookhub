import { HookCategory } from "@/lib/types";

const categoryStyles: Record<HookCategory, string> = {
  "Code Quality": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Security: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  Notifications: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  "Developer Experience": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  "CI/CD": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
};

export function CategoryBadge({ category }: { category: HookCategory }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyles[category]}`}
    >
      {category}
    </span>
  );
}
