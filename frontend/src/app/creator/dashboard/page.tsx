'use client';

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { StoryRail } from "@/components/story-rail";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function CreatorDashboard() {
  const { currentUser, liveStreams, stories, launchLive, endLive, postStory } =
    useDemoApp();
  const [liveForm, setLiveForm] = useState({
    title: "",
    category: "",
    thumbnailUrl: "",
    isHD: true,
    isPremium: false,
  });
  const [storyForm, setStoryForm] = useState({
    caption: "",
    imageUrl: "",
  });
  const [feedback, setFeedback] = useState("");
  const activeStream = useMemo(
    () =>
      liveStreams.find(
        (stream) => stream.streamerId === currentUser?.id && stream.isActive,
      ) ?? null,
    [currentUser?.id, liveStreams],
  );

  const ownStories = stories.filter((story) => story.userId === currentUser?.id);

  if (!currentUser) {
    return (
      <SiteShell contentClassName="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10">
            <h1 className="text-3xl font-bold">Connexion requise</h1>
            <p className="mt-3 text-white/65">
              Connecte-toi pour acceder au tableau de bord createur.
            </p>
            <Link
              href="/connexion"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 font-semibold"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  if (currentUser.role !== "CREATOR") {
    return (
      <SiteShell contentClassName="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10">
            <h1 className="text-3xl font-bold">Acces reserve aux createurs</h1>
            <p className="mt-3 text-white/65">
              Seuls les comptes createurs peuvent lancer un live et poster des
              stories 24h.
            </p>
            <Link
              href="/inscription"
              className="mt-6 inline-flex rounded-full border border-white/10 px-6 py-3 text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Creer un compte createur
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell contentClassName="py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-[#ff006e]">
            Tableau de bord createur
          </p>
          <h1 className="mt-3 text-4xl font-bold">
            Bonjour {currentUser.displayName}
          </h1>
          <p className="mt-3 max-w-2xl text-white/65">
            Depuis ici tu peux lancer ton live en tant que createur et publier
            des stories qui expirent au bout de 24h.
          </p>
          {feedback && (
            <div className="mt-5 rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-200">
              {feedback}
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="rounded-[2rem] border border-red-500/25 bg-red-500/10 p-8">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
              <h2 className="text-2xl font-bold">Lancer un live</h2>
            </div>
            <p className="mt-3 text-white/65">
              Un live actif maximum par createur. En relancant un live, le
              precedent est automatiquement ferme.
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                value={liveForm.title}
                onChange={(event) =>
                  setLiveForm({ ...liveForm, title: event.target.value })
                }
                placeholder="Titre du live"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-[#ff006e]"
              />
              <input
                type="text"
                value={liveForm.category}
                onChange={(event) =>
                  setLiveForm({ ...liveForm, category: event.target.value })
                }
                placeholder="Categorie"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-[#ff006e]"
              />
              <input
                type="url"
                value={liveForm.thumbnailUrl}
                onChange={(event) =>
                  setLiveForm({ ...liveForm, thumbnailUrl: event.target.value })
                }
                placeholder="URL de miniature (optionnel)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-[#ff006e]"
              />
              <div className="flex flex-wrap gap-4 text-sm text-white/75">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={liveForm.isHD}
                    onChange={(event) =>
                      setLiveForm({ ...liveForm, isHD: event.target.checked })
                    }
                    className="accent-[#ff006e]"
                  />
                  HD
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={liveForm.isPremium}
                    onChange={(event) =>
                      setLiveForm({
                        ...liveForm,
                        isPremium: event.target.checked,
                      })
                    }
                    className="accent-[#ff006e]"
                  />
                  Premium
                </label>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!liveForm.title.trim()) {
                      setFeedback("Ajoute un titre avant de lancer le live.");
                      return;
                    }

                    const stream = launchLive({
                      userId: currentUser.id,
                      title: liveForm.title,
                      category: liveForm.category,
                      thumbnailUrl: liveForm.thumbnailUrl,
                      isHD: liveForm.isHD,
                      isPremium: liveForm.isPremium,
                    });

                    setFeedback("Le live a bien ete lance.");
                    setLiveForm({
                      title: stream.title,
                      category: stream.category,
                      thumbnailUrl: stream.thumbnailUrl,
                      isHD: stream.isHD,
                      isPremium: stream.isPremium,
                    });
                  }}
                  className="rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-6 py-3 font-semibold"
                >
                  Go live
                </button>
                {activeStream && (
                  <>
                    <Link
                      href={`/live/${activeStream.id}`}
                      className="rounded-full border border-white/10 px-6 py-3 text-white/80 transition hover:border-white/30 hover:text-white"
                    >
                      Voir le live
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        endLive(activeStream.id, currentUser.id);
                        setFeedback("Le live actif a ete ferme.");
                      }}
                      className="rounded-full border border-red-500/30 px-6 py-3 text-red-200 transition hover:bg-red-500/10"
                    >
                      Arreter le live
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">Poster une story 24h</h2>
            <p className="mt-3 text-white/65">
              Ta story est visible immediatement puis disparait
              automatiquement 24h apres sa publication.
            </p>

            <div className="mt-6 space-y-4">
              <textarea
                value={storyForm.caption}
                onChange={(event) =>
                  setStoryForm({ ...storyForm, caption: event.target.value })
                }
                placeholder="Que veux-tu partager aujourd'hui ?"
                className="h-32 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-[#ff006e]"
              />
              <input
                type="url"
                value={storyForm.imageUrl}
                onChange={(event) =>
                  setStoryForm({ ...storyForm, imageUrl: event.target.value })
                }
                placeholder="URL d'image optionnelle"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-[#ff006e]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!storyForm.caption.trim()) {
                    setFeedback("Ajoute un texte avant de publier la story.");
                    return;
                  }

                  postStory({
                    userId: currentUser.id,
                    caption: storyForm.caption,
                    imageUrl: storyForm.imageUrl,
                  });

                  setStoryForm({ caption: "", imageUrl: "" });
                  setFeedback("La story a bien ete publiee pour 24h.");
                }}
                className="rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 font-semibold"
              >
                Publier la story
              </button>
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <StoryRail
            title="Mes stories actives"
            emptyLabel="Aucune story active. Poste-en une depuis le formulaire."
            stories={ownStories}
          />

          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">Resume createur</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-sm text-white/50">Stories actives</p>
                <p className="mt-1 text-3xl font-bold">{ownStories.length}</p>
              </div>
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-sm text-white/50">Statut live</p>
                <p className="mt-1 text-3xl font-bold">
                  {activeStream ? "En direct" : "Hors ligne"}
                </p>
              </div>
              <div className="rounded-2xl bg-black/20 p-4">
                <p className="text-sm text-white/50">Profil public</p>
                <Link
                  href={`/${currentUser.username}`}
                  className="mt-2 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:text-white"
                >
                  Voir mon profil
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
