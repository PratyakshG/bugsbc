import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { siteConfig } from "@/config";
import { IMember } from "@/models/Member";
import { Bug } from "lucide-react";
import {
  dashboardBottomNavigation,
  dashboardMainNavigation,
} from "../navigation";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";

interface AppSidebarProps {
  member: IMember;
}

export function AppSidebar({ member }: AppSidebarProps) {
  return (
    <Sidebar
      variant="inset"
      collapsible="icon"
    >
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <Bug
            size={22}
            strokeWidth={1.5}
            className="shrink-0"
          />
          <h2 className="font-medium text-lg group-data-[collapsible=icon]:hidden">
            {siteConfig.name}
          </h2>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={dashboardMainNavigation} />
        <NavMain items={dashboardBottomNavigation} />
      </SidebarContent>

      <NavUser member={member} />
    </Sidebar>
  );
}
