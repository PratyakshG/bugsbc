"use client";

import { authClient } from "@/lib/auth/client";
import { FcGoogle } from "react-icons/fc";

export default function GoogleSignInButton() {
  const handleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <button
      onClick={handleLogin}
      className="flex w-full items-center justify-center gap-3 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium transition hover:bg-neutral-100 cursor-pointer"
    >
      <FcGoogle size={20} />
      Continue with Google
    </button>
  );
}
