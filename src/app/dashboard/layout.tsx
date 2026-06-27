import { AppNavbar, AppSidebar } from "@/features/dashboard";
import { getCurrentMember } from "@/features/member";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { redirect } from "next/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/sign-in");
  }

  return (
    <SidebarProvider>
      <TooltipProvider>
        <AppSidebar member={member} />

        <SidebarInset>
          <AppNavbar />

          <main className="flex-1 p-6">{children}</main>
        </SidebarInset>
      </TooltipProvider>
    </SidebarProvider>
  );
}
