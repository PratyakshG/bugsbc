import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export function AppNavbar() {
  return (
    <header className="flex h-16 items-center border-b px-4">
      <SidebarTrigger />

      {/* <Separator
        orientation="vertical"
        className="mx-4 h-6"
      /> */}

      <h1 className="font-medium">Dashboard</h1>

      <div className="ml-auto">{/* User Menu will go here */}</div>
    </header>
  );
}
