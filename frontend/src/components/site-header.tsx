'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { useDemoApp } from "@/hooks/use-demo-app";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, searchUsers } = useDemoApp();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchUsers(query), [query, searchUsers]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!query.trim()) {
      return;
    }

    const exactMatch = results.find(
      (user) => user.username.toLowerCase() === query.trim().toLowerCase(),
    );

    if (exactMatch) {
      router.push(`/${exactMatch.username}`);
      setQuery("");
      return;
    }

    router.push(`/explore?search=${encodeURIComponent(query.trim())}`);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <nav className="border-b border-white/10 backdrop-blur-md bg-[#050508]/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 flex-wrap items-center justify-between gap-4 py-3 md:flex-nowrap">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] animate-glow-blue" />
            <span className="text-xl font-bold animate-glow-pink">PLSR</span>
          </Link>

          <form
            onSubmit={handleSubmit}
            className="relative order-3 w-full md:order-none md:max-w-md"
          >
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/45">
              🔎
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Chercher un utilisateur"
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white outline-none transition focus:border-[#ff006e] focus:ring-2 focus:ring-[#ff006e]/30"
            />

            {query.trim() && results.length > 0 && (
              <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] overflow-hidden rounded-2xl border border-white/10 bg-[#12121a] shadow-2xl backdrop-blur-xl">
                {results.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => {
                      setQuery("");
                      router.push(`/${user.username}`);
                    }}
                    className="flex w-full items-center justify-between gap-3 border-b border-white/5 px-4 py-3 text-left transition hover:bg-white/5 last:border-b-0"
                  >
                    <span className="flex items-center gap-3">
                      <img
                        src={user.avatarUrl}
                        alt={user.displayName}
                        className="h-9 w-9 rounded-full border border-white/10 bg-white/5"
                      />
                      <span>
                        <span className="block text-sm font-semibold">
                          {user.displayName}
                        </span>
                        <span className="block text-xs text-white/50">
                          @{user.username}
                        </span>
                      </span>
                    </span>
                    <span className="rounded-full border border-white/10 px-2 py-1 text-[11px] text-white/60">
                      {user.role === "CREATOR" ? "Créateur" : "Membre"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/live"
              className={`px-4 py-2 rounded-full text-sm font-medium transition flex items-center gap-2 ${
                isActive("/live") ? "bg-white/10 text-white" : "text-white/80 hover:text-white"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Live
            </Link>
            <Link
              href="/explore"
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                isActive("/explore") ? "bg-white/10 text-white" : "text-white/80 hover:text-white"
              }`}
            >
              Explorer
            </Link>

            {currentUser ? (
              <>
                {currentUser.role === "CREATOR" && (
                  <Link
                    href="/creator/dashboard"
                    className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white"
                  >
                    Tableau de bord
                  </Link>
                )}
                <Link
                  href={`/${currentUser.username}`}
                  className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] text-xs font-bold">
                    {currentUser.username.slice(0, 1).toUpperCase()}
                  </span>
                  @{currentUser.username}
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30"
                >
                  Deconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white"
                >
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30"
                >
                  S&apos;inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
