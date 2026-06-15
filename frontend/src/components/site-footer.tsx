import Link from "next/link";

const footerGroups = [
  { label: "CGU", href: "/infos/cgu" },
  { label: "CGV", href: "/infos/cgv" },
  { label: "FAQ", href: "/infos/faq" },
  { label: "Confidentialité", href: "/infos/confidentialite" },
  { label: "Mentions légales", href: "/infos/mentions-legales" },
  { label: "Support", href: "/infos/support" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <div className="mb-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec]" />
              <span className="font-bold text-lg">PLSR</span>
            </div>
            <p className="text-sm text-white/55">
              Plateforme creatrice avec recherche utilisateur, lives et stories
              ephimeres 24h.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {footerGroups.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:border-white/30 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
