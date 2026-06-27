import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppNavbar() {
  return (
    <header className="flex h-16 items-center border-b px-4">
      <SidebarTrigger />

      <h1 className="font-medium">Dashboard</h1>

      <div className="ml-auto">{/* User Menu will go here */}</div>
    </header>
  );
}
