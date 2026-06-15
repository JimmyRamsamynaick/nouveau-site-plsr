'use client';

import Link from "next/link";
import { useParams } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { StoryRail } from "@/components/story-rail";
import { useDemoApp } from "@/hooks/use-demo-app";

const contentCards = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  image: `https://picsum.photos/seed/plsr-content-${index + 1}/500/500`,
}));

export default function ProfilePage() {
  const params = useParams<{ username: string }>();
  const { liveStreams, stories, users } = useDemoApp();
  const profile =
    users.find(
      (user) => user.username.toLowerCase() === params.username.toLowerCase(),
    ) ?? null;

  if (!profile) {
    return (
      <SiteShell contentClassName="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10">
            <h1 className="text-3xl font-bold">Profil introuvable</h1>
            <p className="mt-3 text-white/65">
              Ce pseudo n&apos;existe pas encore sur la plateforme.
            </p>
            <Link
              href="/explore"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 font-semibold"
            >
              Retour a l&apos;explore
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  const activeStories = stories.filter((story) => story.userId === profile.id);
  const activeLive =
    liveStreams.find((stream) => stream.streamerId === profile.id) ?? null;

  return (
    <SiteShell>
      <div className="relative h-64 sm:h-80">
        <img
          src={profile.coverUrl}
          alt={profile.displayName}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] to-transparent" />
      </div>

      <div className="mx-auto -mt-20 max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <aside className="rounded-[2rem] border border-white/10 bg-[#0b0b10]/95 p-8 backdrop-blur">
            <img
              src={profile.avatarUrl}
              alt={profile.displayName}
              className="h-28 w-28 rounded-3xl border-4 border-[#ff006e] object-cover"
            />
            <div className="mt-5 flex items-center gap-3">
              <h1 className="text-3xl font-bold">{profile.displayName}</h1>
              {profile.isPremium && (
                <span className="rounded-full bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] px-3 py-1 text-xs font-semibold">
                  Premium
                </span>
              )}
            </div>
            <p className="mt-2 text-white/50">
              @{profile.username} · {profile.category} · {profile.age} ans
            </p>
            <p className="mt-5 text-white/75">{profile.bio}</p>

            <div className="mt-6 grid gap-3">
              {activeLive ? (
                <Link
                  href={`/live/${activeLive.id}`}
                  className="rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-5 py-3 text-center font-semibold"
                >
                  Voir le live en cours
                </Link>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/60">
                  Aucun live en cours
                </div>
              )}
              <button
                type="button"
                className="neon-button rounded-full px-5 py-3 text-sm font-medium"
              >
                Envoyer un message
              </button>
            </div>
          </aside>

          <section className="space-y-8">
            <StoryRail
              title={`Stories de ${profile.displayName}`}
              emptyLabel="Aucune story active pour ce profil."
              stories={activeStories}
            />

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Galerie</h2>
                <span className="text-sm text-white/50">
                  Profil public demonstration
                </span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {contentCards.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-3xl border border-white/10 bg-black/20"
                  >
                    <img
                      src={item.image}
                      alt={`Contenu ${item.id}`}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
