'use client';

import Link from "next/link";
import { useState } from "react";
import { DemoStory } from "@/lib/demo-store";
import { useDemoApp } from "@/hooks/use-demo-app";

function getRemainingHours(expiresAt: string) {
  const remainingMs = new Date(expiresAt).getTime() - Date.now();
  return Math.max(1, Math.ceil(remainingMs / (60 * 60 * 1000)));
}

export function StoryRail({
  title = "Stories du moment",
  emptyLabel = "Aucune story active pour le moment.",
  stories,
}: {
  title?: string;
  emptyLabel?: string;
  stories?: DemoStory[];
}) {
  const { users, stories: appStories } = useDemoApp();
  const [selectedStory, setSelectedStory] = useState<DemoStory | null>(null);
  const visibleStories = stories ?? appStories;

  if (visibleStories.length === 0) {
    return (
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="mb-2 text-lg font-semibold">{title}</div>
        <p className="text-sm text-white/55">{emptyLabel}</p>
      </section>
    );
  }

  return (
    <>
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-sm text-white/55">
              Chaque story disparait automatiquement apres 24h.
            </p>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {visibleStories.map((story) => {
            const author = users.find((user) => user.id === story.userId);

            if (!author) {
              return null;
            }

            return (
              <button
                key={story.id}
                type="button"
                onClick={() => setSelectedStory(story)}
                className="min-w-[180px] rounded-3xl border border-white/10 bg-[#12121a] p-3 text-left transition hover:border-[#ff006e]/50"
              >
                <div className="mb-3 flex items-center gap-3">
                  <img
                    src={author.avatarUrl}
                    alt={author.displayName}
                    className="h-12 w-12 rounded-full border-2 border-[#ff006e]"
                  />
                  <div>
                    <div className="font-semibold">{author.displayName}</div>
                    <div className="text-xs text-white/50">
                      Expire dans {getRemainingHours(story.expiresAt)}h
                    </div>
                  </div>
                </div>
                <div className="aspect-[9/14] overflow-hidden rounded-2xl bg-white/5">
                  {story.imageUrl ? (
                    <img
                      src={story.imageUrl}
                      alt={story.caption}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#ff006e]/20 to-[#8338ec]/20 px-4 text-center text-sm text-white/75">
                      {story.caption}
                    </div>
                  )}
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-white/70">
                  {story.caption}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {selectedStory && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#12121a] p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">
                  {
                    users.find((user) => user.id === selectedStory.userId)
                      ?.displayName
                  }
                </div>
                <div className="text-xs text-white/50">
                  Plus que {getRemainingHours(selectedStory.expiresAt)}h
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="text-2xl text-white/60 transition hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white/5">
              {selectedStory.imageUrl ? (
                <img
                  src={selectedStory.imageUrl}
                  alt={selectedStory.caption}
                  className="h-[480px] w-full object-cover"
                />
              ) : (
                <div className="flex h-[480px] items-center justify-center bg-gradient-to-br from-[#ff006e]/20 to-[#8338ec]/20 p-8 text-center text-lg text-white/85">
                  {selectedStory.caption}
                </div>
              )}
            </div>

            <p className="mt-4 text-white/80">{selectedStory.caption}</p>
            <Link
              href={`/${
                users.find((user) => user.id === selectedStory.userId)?.username
              }`}
              className="mt-4 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 transition hover:border-white/30 hover:text-white"
            >
              Voir le profil
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
