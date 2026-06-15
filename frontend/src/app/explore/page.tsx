'use client';

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { StoryRail } from "@/components/story-rail";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function ExplorePage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const { creators, stories } = useDemoApp();

  const filteredCreators = creators.filter((creator) =>
    [creator.username, creator.displayName, creator.category, creator.bio]
      .join(" ")
      .toLowerCase()
      .includes(query),
  );

  return (
    <SiteShell contentClassName="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-[#ff006e]">
            Explorer
          </p>
          <h1 className="mt-3 text-4xl font-bold">Trouver un createur</h1>
          <p className="mt-3 max-w-2xl text-white/65">
            Utilise la loupe dans le header pour chercher un utilisateur, puis
            retrouve ici les createurs, leurs stories actives et leurs lives.
          </p>
          {query && (
            <div className="mt-5 inline-flex rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/75">
              Resultats pour : {query}
            </div>
          )}
        </div>

        <StoryRail
          title="Stories des createurs"
          stories={stories.filter((story) =>
            creators.some((creator) => creator.id === story.userId),
          )}
        />

        {filteredCreators.length === 0 ? (
          <div className="rounded-[2rem] border border-white/10 bg-white/5 py-20 text-center">
            <div className="text-5xl">?</div>
            <h2 className="mt-4 text-2xl font-bold">Aucun profil trouve</h2>
            <p className="mt-2 text-white/60">
              Essaie un autre pseudo ou cree un compte createur pour apparaitre
              ici.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCreators.map((creator) => {
              const creatorStories = stories.filter(
                (story) => story.userId === creator.id,
              );

              return (
                <Link
                  key={creator.id}
                  href={`/${creator.username}`}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition hover:border-[#ff006e]/40"
                >
                  <img
                    src={creator.coverUrl}
                    alt={creator.displayName}
                    className="h-44 w-full object-cover transition group-hover:scale-105"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={creator.avatarUrl}
                        alt={creator.displayName}
                        className="h-16 w-16 rounded-full border-2 border-[#ff006e]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-bold">
                            {creator.displayName}
                          </h2>
                          {creator.isPremium && (
                            <span className="rounded-full bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] px-2 py-1 text-[11px] font-semibold">
                              Premium
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-white/50">
                          @{creator.username} · {creator.category}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 line-clamp-3 text-white/65">
                      {creator.bio}
                    </p>

                    <div className="mt-5 flex items-center justify-between text-sm text-white/55">
                      <span>{creatorStories.length} story active</span>
                      <span>{creator.age} ans</span>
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
