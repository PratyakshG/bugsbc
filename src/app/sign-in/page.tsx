import GoogleSignInButton from "@/features/auth/components/GoogleSignInButton";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Welcome Back</h1>

          <p className="mt-2 text-sm text-neutral-500">
            Sign in to continue to BugBC
          </p>
        </div>

        <GoogleSignInButton />

        <div className="mt-8 text-center text-xs text-neutral-500">
          By continuing, you agree to our
          <span className="mx-1 font-medium text-black">Terms</span>&
          <span className="ml-1 font-medium text-black">Privacy Policy</span>
        </div>
      </div>
    </main>
  );
}
