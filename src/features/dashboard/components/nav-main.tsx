"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

import type { DashboardNavItem } from "../types";

interface NavMainProps {
  items: DashboardNavItem[];
}

export function NavMain({ items }: NavMainProps) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                isActive={isActive}
                tooltip={item.title}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 w-full",
                    item.disabled && "pointer-events-none opacity-50",
                  )}
                >
                  <Icon className="size-4" />

                  <span>{item.title}</span>

                  {item.badge && (
                    <span className="ml-auto text-xs">{item.badge}</span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
