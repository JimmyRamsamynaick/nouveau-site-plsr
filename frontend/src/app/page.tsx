import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { StoryRail } from "@/components/story-rail";

const features = [
  {
    title: "Recherche utilisateur rapide",
    description:
      "La loupe dans le header permet de trouver instantanément un membre ou un créateur.",
    accent: "from-[#00f5ff] to-[#8338ec]",
  },
  {
    title: "Lives réservés aux créateurs",
    description:
      "Les comptes créateurs connectés peuvent lancer un live en quelques secondes depuis le tableau de bord.",
    accent: "from-[#ff006e] to-[#ffbe0b]",
  },
  {
    title: "Stories 24h",
    description:
      "Les créateurs peuvent publier des stories visibles pendant 24h avant expiration automatique.",
    accent: "from-[#8338ec] to-[#3a86ff]",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_10%_20%,_rgba(131,56,236,0.25),_transparent_50%),radial-gradient(circle_at_90%_80%,_rgba(255,0,110,0.25),_transparent_50%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 sm:p-16">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8338ec10_1px,transparent_1px),linear-gradient(to_bottom,#ff006e10_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"></div>
          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#ff006e] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff006e] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff006e]"></span>
              </span>
              PLSR Platform
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-tight sm:text-6xl lg:text-8xl">
              Bienvenue au <span className="bg-gradient-to-r from-[#ff006e] via-[#8338ec] to-[#00f5ff] bg-clip-text text-transparent">Palais du plaisir</span>.
              <br className="hidden sm:block" />
              Un lieu pensé pour les créateurs
              <br className="hidden sm:block" />
              et ceux qui veulent les découvrir.
            </h1>
            <p className="mt-8 max-w-2xl text-xl text-white/70 leading-relaxed">
              Explore les profils, entre dans les lives et retrouve un univers
              premium où les créateurs peuvent aussi partager leurs stories
              pendant 24h.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/explore"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-10 py-4 text-lg font-semibold text-white shadow-[0_0_30px_rgba(255,0,110,0.4)] transition-all hover:shadow-[0_0_50px_rgba(255,0,110,0.6)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Entrer dans le palais
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#8338ec] to-[#ff006e] opacity-0 transition-opacity group-hover:opacity-100"></span>
              </Link>
              <Link
                href="/creator/dashboard"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-10 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:border-[#ff006e]/50 hover:bg-white/10"
              >
                Accès créateur
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <StoryRail />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:border-white/20 hover:bg-white/8 hover:-translate-y-1"
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r ${feature.accent} shadow-lg`}
              >
                <span className="text-2xl font-bold">+</span>
              </div>
              <h2 className="text-xl font-semibold">{feature.title}</h2>
              <p className="mt-3 text-white/60 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
