"use client";

import { Bell, Bug, Home, Lightbulb, Settings, User } from "lucide-react";
import type { DashboardNavItem } from "./types";

export const dashboardMainNavigation: DashboardNavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Issues",
    href: "/dashboard/issues",
    icon: Bug,
  },
  {
    title: "Solutions",
    href: "/dashboard/solutions",
    icon: Lightbulb,
  },
];

export const dashboardBottomNavigation: DashboardNavItem[] = [
  {
    title: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];
