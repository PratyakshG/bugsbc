import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { siteConfig } from "@/config";
import {
  dashboardBottomNavigation,
  dashboardMainNavigation,
} from "../navigation";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { IMember } from "@/models/Member";
// import type { I } from "@/features/member/types";

interface AppSidebarProps {
  member: IMember;
}

export function AppSidebar({ member }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-4">
        <h2 className="text-lg font-bold">{siteConfig.name}</h2>
      </SidebarHeader>

      <SidebarContent className="gap-4">
        <NavMain items={dashboardMainNavigation} />
        <NavMain items={dashboardBottomNavigation} />
      </SidebarContent>

      <NavUser member={member} />
    </Sidebar>
  );
}
