export default function ProfilePage({ params }: { params: { username: string } }) {
  // Mock data for demo
  const profile = {
    username: params.username,
    displayName: "Lexie's Univers",
    bio: "Coucou, moi c'est Lexie 19 ans et un bon 95C ;) Si tu aimes les goths et les rousses je suis parfaite pour toi ~ N'hésites pas à m'envoyer un mp pour connaître mes dispos pour plus de prestations.",
    avatarUrl: "https://picsum.photos/200/200",
    coverUrl: "https://picsum.photos/1200/400",
    gender: "Femme",
    age: 19,
    isPremium: true,
    posts: 44,
    isOnline: true
  };

  const contents = [
    { id: 1, thumbnail: "https://picsum.photos/300/300?random=1", isFree: false, price: 4.99, isPurchased: false },
    { id: 2, thumbnail: "https://picsum.photos/300/300?random=2", isFree: true, price: 0, isPurchased: true },
    { id: 3, thumbnail: "https://picsum.photos/300/300?random=3", isFree: false, price: 7.99, isPurchased: true },
    { id: 4, thumbnail: "https://picsum.photos/300/300?random=4", isFree: true, price: 0, isPurchased: true },
    { id: 5, thumbnail: "https://picsum.photos/300/300?random=5", isFree: false, price: 5.99, isPurchased: false },
    { id: 6, thumbnail: "https://picsum.photos/300/300?random=6", isFree: true, price: 0, isPurchased: true }
  ];

  // Mock authentication state
  const isAuthenticated = false;
  const userPurchasedContentIds = [3];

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

      <main className="flex-1">
        {/* Cover Image */}
        <div className="relative h-64 md:h-80">
          <img 
            src={profile.coverUrl} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Side - Profile Info */}
            <div className="lg:w-1/3">
              {/* Avatar & Basic Info */}
              <div className="mb-6">
                <div className="relative">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-[#ff006e] shadow-lg shadow-[#ff006e]/30">
                    <img 
                      src={profile.avatarUrl} 
                      alt={profile.displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {profile.isOnline && (
                    <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-[#050508]"></div>
                  )}
                </div>
              </div>

              {/* Username & Premium Badge */}
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold">{profile.displayName}</h1>
                {profile.isPremium && (
                  <span className="px-3 py-1 bg-gradient-to-r from-[#ff006e] to-[#8338ec] rounded-full text-xs font-semibold flex items-center gap-1">
                    👑 PREMIUM
                  </span>
                )}
              </div>

              {/* Age & Gender */}
              <p className="text-white/60 text-sm mb-4">
                {profile.gender} · {profile.age} ans
              </p>

              {/* Bio */}
              <p className="text-white/80 mb-6 leading-relaxed">
                {profile.bio}
              </p>

              {/* Quick Actions */}
                  <div className="flex gap-3 mb-8">
                    <button className="neon-button flex-1 py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2">
                      🖼️ Photo personnalisée
                    </button>
                    <button className="neon-button flex-1 py-2 rounded-full text-sm font-medium flex items-center justify-center gap-2">
                      🎬 Vidéo personnalisée
                    </button>
                  </div>

                  {/* Stats Card */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
                    <div className="grid grid-cols-1 gap-3">
                      <div className="bg-white/5 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold">{profile.posts}</div>
                        <div className="text-xs text-white/50">Publications</div>
                      </div>
                    </div>
                  </div>
            </div>

            {/* Right Side - Content */}
            <div className="lg:w-2/3">
              {/* Messaging Section */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ff006e]/20 flex items-center justify-center">
                      💬
                    </div>
                    <div>
                      <h3 className="font-semibold">Messagerie privée</h3>
                      <p className="text-xs text-white/50">Ouverte à tous, gratuit</p>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-[#ff006e] to-[#ff4d8d] px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    💬 Envoyer un message
                  </button>
                </div>
              </div>

              {/* Subscription Section */}
              <div className="bg-white/5 border border-[#ff006e]/30 rounded-2xl p-5 mb-6 shadow-lg shadow-[#ff006e]/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ff006e]/20 flex items-center justify-center">
                      💝
                    </div>
                    <div>
                      <h3 className="font-semibold">Abonnement tout-accès</h3>
                      <p className="text-xs text-white/50">Débloque tout le contenu de {profile.displayName} pendant 30 jours.</p>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-[#ff006e] to-[#ff4d8d] px-5 py-2 rounded-full text-sm font-semibold">
                    S'abonner - 14,00 €
                  </button>
                </div>
              </div>

              {/* Gifts Received */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <span>🎁</span>
                  <h3 className="font-semibold">CADEAUX REÇUS</h3>
                </div>
                <div className="flex gap-2">
                  <span className="text-2xl">🌹</span>
                </div>
              </div>

              {/* Content Grid */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[#ff006e]">⭐</span>
                    <h3 className="text-xl font-bold">Contenu</h3>
                  </div>
                  <span className="text-white/50 text-sm">{profile.posts} publications</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {contents.map((content) => {
                    const hasAccess = content.isFree || (isAuthenticated && userPurchasedContentIds.includes(content.id));
                    
                    return (
                      <div key={content.id} className="relative aspect-square rounded-2xl overflow-hidden group">
                        <img 
                          src={content.thumbnail} 
                          alt="Content"
                          className={`w-full h-full object-cover transition-transform group-hover:scale-105 ${!hasAccess ? 'blur-xl' : ''}`}
                        />
                        
                        {!hasAccess ? (
                          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                            <span className="text-2xl">🔒</span>
                            <span className="text-sm font-semibold">{content.price.toFixed(2)} €</span>
                            <button className="px-4 py-1.5 bg-gradient-to-r from-[#ff006e] to-[#8338ec] rounded-full text-xs font-semibold hover:scale-105 transition-transform">
                              Acheter
                            </button>
                          </div>
                        ) : !content.isFree ? (
                          <div className="absolute top-2 right-2 px-2 py-1 bg-green-500/80 rounded-full text-xs font-semibold">
                            ✅ Acheté
                          </div>
                        ) : (
                          <div className="absolute top-2 right-2 px-2 py-1 bg-blue-500/80 rounded-full text-xs font-semibold">
                            🆓 Gratuit
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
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
