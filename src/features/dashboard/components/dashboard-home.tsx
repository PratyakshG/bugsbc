import { Button } from "@/components/ui/button";
import Link from "next/link";

export function DashboardHome() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back 👋</h1>

        <p className="mt-2 text-muted-foreground">
          What would you like to do today?
        </p>
      </section>

      <section className="flex gap-4">
        <Button>
          <Link href="/dashboard/issues/new">Post an Issue</Link>
        </Button>

        <Button variant="outline">
          <Link href="/dashboard/issues">Browse Issues</Link>
        </Button>
      </section>

      <section className="rounded-xl border p-6">
        <h2 className="font-semibold">Recent Activity</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          You haven&apos;t posted or solved any issues yet.
        </p>
      </section>
    </div>
  );
}
