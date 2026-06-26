import type { LucideIcon } from "lucide-react";

export interface DashboardNavItem {
  title: string;
  href: string;
  icon: LucideIcon;

  disabled?: boolean;
  external?: boolean;
  badge?: string | number;

  children?: DashboardNavItem[];
}
