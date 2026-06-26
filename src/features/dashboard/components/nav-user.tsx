"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { IMember } from "@/models/Member";

interface NavUserProps {
  member: IMember;
}

export function NavUser({ member }: NavUserProps) {
  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg">
            <Avatar className="size-8">
              <AvatarImage src={member.avatar} />

              <AvatarFallback>
                {member.displayName?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col overflow-hidden text-left">
              <span className="truncate text-sm font-medium">
                {member.displayName}
              </span>

              <span className="truncate text-xs text-muted-foreground">
                @{member.username ?? "complete-profile"}
              </span>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
