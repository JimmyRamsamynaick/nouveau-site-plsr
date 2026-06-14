export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-md bg-[#050508]/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] animate-glow-blue"></div>
              <span className="text-xl font-bold animate-glow-pink">PLSR</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="/live" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition flex items-center gap-1">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                Live
              </a>
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition">
                Explorer
              </a>
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition">
                Créateurs
              </a>
              <a href="/connexion" className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white">
                Se connecter
              </a>
              <a href="/inscription" className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition">
                S'inscrire
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="animate-glow-pink">Découvre</span>{" "}
              <span className="text-white">l'expérience</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
              Plateforme sécurisée pour créateurs et fans. Contenu premium, livraison automatique, 100% discret.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/explore"
                className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-8 py-4 rounded-full text-lg font-semibold text-white shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition text-center"
              >
                Explorer les créateurs
              </a>
              <a 
                href="/creator/dashboard"
                className="neon-button px-8 py-4 rounded-full text-lg font-semibold text-white text-center"
              >
                Tableau de bord créateur
              </a>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#00f5ff] to-[#8338ec] mb-4 flex items-center justify-center">
                🔐
              </div>
              <h3 className="text-xl font-semibold mb-2">Sécurité maximale</h3>
              <p className="text-white/60">RGPD, anonymisation, paiements sécurisés. Votre confidentialité est notre priorité.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] mb-4 flex items-center justify-center">
                💰
              </div>
              <h3 className="text-xl font-semibold mb-2">Monétisation automatisée</h3>
              <p className="text-white/60">Vendez votre contenu, recevez vos revenus automatiquement. Pas d'intervention manuelle.</p>
            </div>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#8338ec] to-[#3a86ff] mb-4 flex items-center justify-center">
                🎨
              </div>
              <h3 className="text-xl font-semibold mb-2">Design immersif</h3>
              <p className="text-white/60">Interface moderne, ambiance LED, expérience fluide sur mobile et desktop.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec]"></div>
              <span className="font-bold">PLSR</span>
            </div>
            <div className="text-white/50 text-sm">
              Palais Du plaisir
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

