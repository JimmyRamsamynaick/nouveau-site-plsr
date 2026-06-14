export default function LivePage() {
  const liveStreams: any[] = [];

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
              <a href="/live" className="px-4 py-2 rounded-full text-sm font-medium text-white transition flex items-center gap-1 bg-white/10">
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
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h1 className="text-3xl font-bold">
              <span className="text-red-500">LIVE</span> Streams
            </h1>
            <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium">
              {liveStreams.length} en direct
            </span>
          </div>

          {/* Categories */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            <button className="px-4 py-2 bg-gradient-to-r from-[#ff006e] to-[#8338ec] rounded-full text-sm font-medium whitespace-nowrap">
              Tous
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 transition whitespace-nowrap">
              Femmes
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 transition whitespace-nowrap">
              Hommes
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 transition whitespace-nowrap">
              Couples
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 transition whitespace-nowrap">
              Trans
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium hover:border-white/30 transition whitespace-nowrap">
              Nouveaux
            </button>
          </div>

          {/* Live Stream Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveStreams.map((stream) => (
              <div key={stream.id} className="group cursor-pointer">
                {/* Thumbnail */}
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-3">
                  <img
                    src={stream.thumbnail}
                    alt={stream.streamerName}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508] to-transparent"></div>
                  
                  {/* Live Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="flex items-center gap-1 px-2 py-1 bg-red-500 rounded-md">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                      <span className="text-xs font-bold">LIVE</span>
                    </div>
                    {stream.isHD && (
                      <span className="px-2 py-1 bg-green-500 rounded-md text-xs font-bold">
                        HD
                      </span>
                    )}
                  </div>

                  {/* Premium Badge */}
                  {stream.isPremium && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] rounded-md text-xs font-bold">
                        👑 PREMIUM
                      </span>
                    </div>
                  )}

                  {/* Viewers Count */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 bg-black/70 rounded-md">
                    <span className="text-red-400">👁</span>
                    <span className="text-xs font-medium">{stream.viewers.toLocaleString()}</span>
                  </div>
                </div>

                {/* Streamer Info */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={stream.avatar}
                      alt={stream.streamerName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-[#050508]"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm truncate">{stream.streamerName}</h3>
                    <p className="text-xs text-white/60">{stream.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State if no streams */}
          {liveStreams.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📹</div>
              <h2 className="text-2xl font-bold mb-2">Aucun live pour le moment</h2>
              <p className="text-white/60 max-w-md mx-auto">
                Revenez plus tard pour découvrir les lives en direct !
              </p>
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
