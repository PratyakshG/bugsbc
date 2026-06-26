"use client";

import { authClient } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import React from "react";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in"); // redirect to login page
        },
      },
    });
  };
  return (
    <button
      onClick={handleLogout}
      className="flex w-fit items-center justify-center gap-3 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium transition hover:bg-neutral-100 cursor-pointer"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
