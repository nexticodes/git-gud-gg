import Link from "next/link";
import { auth } from "@/auth";
import { signOutAction } from "@/app/actions/auth";

export async function Header() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href={user ? "/matches" : "/"}
          className="flex items-center gap-2 font-bold tracking-wide"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/assets/gg.svg" alt="" className="h-7 w-7" />
          <span>
            GitGud<span className="text-accent">.GG</span>
          </span>
        </Link>

        {user && (
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/matches" className="hover:text-accent">
              Matches
            </Link>
            <Link href="/matches/new" className="hover:text-accent">
              Log match
            </Link>
            <Link href={`/users/${user.id}`} className="hover:text-accent">
              Profile
            </Link>
            <form action={signOutAction}>
              <button className="rounded bg-white/10 px-3 py-1 transition hover:bg-white/20">
                Log out
              </button>
            </form>
            {user.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt=""
                className="h-8 w-8 rounded-full border border-white/20"
              />
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
