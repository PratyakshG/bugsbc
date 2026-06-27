import LogoutButton from "@/features/auth/components/LogoutButton";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      DB Comnnetced
      <LogoutButton />
      <Link
        href="/dashboard"
        className="flex w-fit items-center justify-center gap-3 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium transition hover:bg-neutral-100 cursor-pointer mt-4"
      >
        dashboard
      </Link>
    </div>
  );
}
