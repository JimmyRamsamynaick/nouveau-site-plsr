'use client';

import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function LivePage() {
  const { currentUser, liveStreams, users } = useDemoApp();

  return (
    <SiteShell contentClassName="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                <h1 className="text-4xl font-bold">Lives en direct</h1>
              </div>
              <p className="mt-3 text-white/65">
                {liveStreams.length} live actif. Les createurs connectes peuvent
                lancer leur live depuis le tableau de bord.
              </p>
            </div>

            {currentUser?.role === "CREATOR" && (
              <Link
                href="/creator/dashboard"
                className="inline-flex rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-6 py-3 font-semibold"
              >
                Lancer mon live
              </Link>
            )}
          </div>
        </div>

        {liveStreams.length === 0 ? (
          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 py-20 text-center">
            <div className="text-5xl">?</div>
            <h2 className="mt-4 text-2xl font-bold">Aucun live en cours</h2>
            <p className="mt-2 text-white/60">
              Les prochains lives apparaitront ici automatiquement.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {liveStreams.map((stream) => {
              const streamer = users.find((user) => user.id === stream.streamerId);

              if (!streamer) {
                return null;
              }

              return (
                <Link
                  key={stream.id}
                  href={`/live/${stream.id}`}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition hover:border-[#ff006e]/40"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={stream.thumbnailUrl}
                      alt={stream.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="flex items-center gap-1 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold">
                        <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                        LIVE
                      </span>
                      {stream.isHD && (
                        <span className="rounded-lg bg-emerald-500 px-2 py-1 text-xs font-bold">
                          HD
                        </span>
                      )}
                    </div>
                    {stream.isPremium && (
                      <span className="absolute right-4 top-4 rounded-lg bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] px-2 py-1 text-xs font-bold">
                        Premium
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 rounded-lg bg-black/70 px-3 py-1 text-sm">
                      {stream.viewers.toLocaleString("fr-FR")} spectateurs
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5">
                    <img
                      src={streamer.avatarUrl}
                      alt={streamer.displayName}
                      className="h-12 w-12 rounded-full border border-white/10"
                    />
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-bold">
                        {stream.title}
                      </h2>
                      <p className="text-sm text-white/55">
                        {streamer.displayName} · {stream.category}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
