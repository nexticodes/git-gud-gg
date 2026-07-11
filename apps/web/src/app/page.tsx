import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { signInWithGoogle } from "@/app/actions/auth";

export default async function Home() {
  const session = await auth();
  if (session?.user) redirect("/matches");

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/assets/gg.svg" alt="" className="h-24 w-24" />
      <h1 className="text-4xl font-bold tracking-tight">
        GitGud<span className="text-accent">.GG</span>
      </h1>
      <p className="max-w-md text-foreground/70">
        Track your Apex Legends match history, log notes on what to improve, and
        watch your stats climb.
      </p>
      <form action={signInWithGoogle}>
        <button className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90">
          Sign in with Google
        </button>
      </form>
    </div>
  );
}
