'use client';

import Link from "next/link";
import { useParams } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function StreamPage() {
  const params = useParams<{ streamId: string }>();
  const { liveStreams, users } = useDemoApp();
  const stream = liveStreams.find((item) => item.id === params.streamId) ?? null;
  const streamer = users.find((user) => user.id === stream?.streamerId) ?? null;

  if (!stream || !streamer) {
    return (
      <SiteShell contentClassName="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10">
            <h1 className="text-3xl font-bold">Live introuvable</h1>
            <p className="mt-3 text-white/65">
              Ce live n&apos;est plus disponible ou vient de se terminer.
            </p>
            <Link
              href="/live"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 font-semibold"
            >
              Retour aux lives
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell contentClassName="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <section className="space-y-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black">
              <img
                src={stream.thumbnailUrl}
                alt={stream.title}
                className="aspect-video w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-3">
                <span className="flex items-center gap-2 rounded-full bg-red-500 px-3 py-1 text-sm font-bold">
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  LIVE
                </span>
                <span className="rounded-full bg-black/60 px-3 py-1 text-sm">
                  {stream.viewers.toLocaleString("fr-FR")} spectateurs
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold">{stream.title}</h1>
                  <p className="mt-2 text-white/70">
                    {streamer.displayName} · {stream.category}
                  </p>
                </div>
                {stream.isPremium && (
                  <span className="rounded-full bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] px-4 py-2 text-sm font-semibold">
                    Live premium
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <h2 className="text-2xl font-bold">A propos du live</h2>
              <p className="mt-3 text-white/65">
                Ce prototype affiche les lives en direct crees depuis le tableau
                de bord createur. Un compte createur connecte peut lancer son
                live, le fermer et etre visible instantanement ici.
              </p>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-4">
                <img
                  src={streamer.avatarUrl}
                  alt={streamer.displayName}
                  className="h-16 w-16 rounded-full border-2 border-[#ff006e]"
                />
                <div>
                  <h2 className="text-xl font-bold">{streamer.displayName}</h2>
                  <p className="text-sm text-white/50">@{streamer.username}</p>
                </div>
              </div>
              <p className="mt-4 text-white/65">{streamer.bio}</p>
              <Link
                href={`/${streamer.username}`}
                className="mt-5 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:text-white"
              >
                Voir le profil
              </Link>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">Infos live</h3>
              <div className="mt-4 space-y-3 text-sm text-white/70">
                <div className="flex items-center justify-between">
                  <span>Qualite</span>
                  <span>{stream.isHD ? "HD" : "Standard"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Type</span>
                  <span>{stream.isPremium ? "Premium" : "Public"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Debut</span>
                  <span>
                    {new Date(stream.startedAt).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}
