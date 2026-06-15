import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

const pages = {
  cgu: {
    title: "Conditions generales d'utilisation",
    intro:
      "Les membres doivent respecter les regles de la plateforme, la legislation applicable et les exigences de moderation.",
    sections: [
      "Les comptes sont personnels et ne doivent pas etre partages.",
      "Les createurs gardent la responsabilite des contenus publies, lives et stories.",
      "Toute violation des regles de securite ou de moderation peut entrainer une suspension.",
    ],
  },
  cgv: {
    title: "Conditions generales de vente",
    intro:
      "Les ventes de contenus, lives premium et pourboires sont facturees selon les tarifs affiches.",
    sections: [
      "Chaque achat est confirme avant validation du paiement.",
      "Les createurs definissent leurs prix et options premium.",
      "Les remboursements sont traites par le support selon les cas prevus.",
    ],
  },
  faq: {
    title: "Foire aux questions",
    intro:
      "Retrouve ici les reponses rapides sur les comptes, les lives, les stories 24h et la facturation.",
    sections: [
      "Comment devenir createur ? Cree un compte puis choisis le role createur a l'inscription.",
      "Comment lancer un live ? Depuis le tableau de bord createur une fois connecte.",
      "Combien de temps dure une story ? Les stories expirent automatiquement apres 24h.",
    ],
  },
  confidentialite: {
    title: "Politique de confidentialite",
    intro:
      "La plateforme limite la collecte de donnees au strict necessaire pour la connexion, la recherche utilisateur et la securite.",
    sections: [
      "Les sessions et donnees de demonstration sont conservees localement dans ce prototype.",
      "Les donnees sensibles doivent etre chiffrees et journalisees correctement en production.",
      "Les demandes de suppression ou d'acces doivent etre traitees par le support.",
    ],
  },
  "mentions-legales": {
    title: "Mentions legales",
    intro:
      "Cette section regroupe les informations legales de reference pour la plateforme et ses services.",
    sections: [
      "Editeur de la plateforme et coordonnees de contact.",
      "Informations d'hebergement, signalement et moderation.",
      "Cadre legal applicable et juridiction competente.",
    ],
  },
  support: {
    title: "Support",
    intro:
      "Besoin d'aide pour un compte, un live ou une story ? Le support centralise toutes les demandes.",
    sections: [
      "Problemes de connexion ou d'acces au compte.",
      "Questions sur les paiements, achats et abonnements.",
      "Demandes de moderation, signalements et suppression de contenu.",
    ],
  },
} as const;

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: keyof typeof pages }>;
}) {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) {
    return (
      <SiteShell contentClassName="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-3xl font-bold">Page introuvable</h1>
          <p className="mt-3 text-white/60">
            Le contenu demande n&apos;est pas disponible.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 font-semibold"
          >
            Retour a l&apos;accueil
          </Link>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell contentClassName="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 sm:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-[#ff006e]">
            Informations
          </p>
          <h1 className="mt-3 text-4xl font-bold">{page.title}</h1>
          <p className="mt-4 max-w-2xl text-white/70">{page.intro}</p>

          <div className="mt-8 space-y-4">
            {page.sections.map((section) => (
              <div
                key={section}
                className="rounded-2xl border border-white/10 bg-black/20 p-5 text-white/75"
              >
                {section}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
