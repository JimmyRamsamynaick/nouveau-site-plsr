export default function ExplorePage() {
  const profiles: any[] = []; // No profiles visible currently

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
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition flex items-center gap-2">
                🔍 Découvrir
              </a>
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition flex items-center gap-2">
                👑 Top créateurs
              </a>
              <a href="/connexion" className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white">
                Connexion
              </a>
              <a href="/inscription" className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30">
                S'inscrire
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">
            <span className="animate-glow-pink">Découvrir</span> les créateurs
          </h1>
          
          {/* Empty State */}
          {profiles.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-2xl font-bold mb-2">Aucun créateur pour le moment</h2>
              <p className="text-white/60 max-w-md mx-auto">
                Revenez bientôt pour découvrir nos créateurs !
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Profiles will be shown here when available */}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-16">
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
