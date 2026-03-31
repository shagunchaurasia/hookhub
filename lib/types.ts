export type HookCategory =
  | "Code Quality"
  | "Security"
  | "Notifications"
  | "Developer Experience"
  | "CI/CD";

export interface Hook {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
}
