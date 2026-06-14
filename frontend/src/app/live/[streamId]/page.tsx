'use client';

import { useState } from 'react';

export default function StreamPage({ params }: { params: { streamId: string } }) {
  const [showTipModal, setShowTipModal] = useState(false);
  const [selectedTip, setSelectedTip] = useState<any>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [tipMessage, setTipMessage] = useState('');

  const streamer = {
    username: "Lexie's Univers",
    displayName: "Lexie's Univers",
    avatar: "https://picsum.photos/200/200?random=200",
    isPremium: true
  };

  const donationGoal = {
    title: "Nouveau jouet ! 🎁",
    description: "Aidez-moi à acheter un nouveau vibromasseur pour vous faire plaisir !",
    target: 500,
    current: 287.50,
    endsAt: "2026-06-20"
  };

  const tipMenu = [
    {
      id: 1,
      name: "Sourire 😊",
      description: "Je vous ferai un beau sourire",
      price: 5,
      image: "https://picsum.photos/100/100?random=201"
    },
    {
      id: 2,
      name: "Bisou 💋",
      description: "Un bisou sensuel pour vous",
      price: 10,
      image: "https://picsum.photos/100/100?random=202"
    },
    {
      id: 3,
      name: "Danse 💃",
      description: "Je danse pour vous pendant 1 minute",
      price: 20,
      image: "https://picsum.photos/100/100?random=203"
    },
    {
      id: 4,
      name: "Bikini 👙",
      description: "Je met mon bikini pour vous",
      price: 35,
      image: "https://picsum.photos/100/100?random=204"
    },
    {
      id: 5,
      name: "Control 🎮",
      description: "Je vous laisse contrôler mon toy 5 min",
      price: 50,
      image: "https://picsum.photos/100/100?random=205"
    },
    {
      id: 6,
      name: "Request 🎤",
      description: "Votre requête personnalisée !",
      price: 100,
      image: "https://picsum.photos/100/100?random=206"
    }
  ];

  const recentTips = [
    { id: 1, username: "Fan123", amount: 10, message: "Tu es incroyable ! 😍", time: "2 min ago" },
    { id: 2, username: "BigSpender", amount: 50, message: "", time: "5 min ago" },
    { id: 3, username: "Anonymous", amount: 5, message: "Merci pour le show !", time: "10 min ago" }
  ];

  const goalPercentage = (donationGoal.current / donationGoal.target) * 100;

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
              <button className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white">
                Connexion
              </button>
              <button className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Stream Section */}
            <div className="lg:col-span-3">
              {/* Stream Container */}
              <div className="relative aspect-video bg-black rounded-2xl overflow-hidden mb-6">
                <img
                  src="https://picsum.photos/1200/675?random=300"
                  alt="Live Stream"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                
                {/* Top Bar */}
                <div className="absolute top-4 left-4 flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500 rounded-md">
                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
                    <span className="text-sm font-bold">LIVE</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 rounded-md">
                    <span className="text-red-400">👁</span>
                    <span className="text-sm font-medium">1,247</span>
                  </div>
                </div>

                {/* Streamer Info */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={streamer.avatar}
                      alt={streamer.displayName}
                      className="w-12 h-12 rounded-full border-2 border-white/20"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold">{streamer.displayName}</h2>
                        {streamer.isPremium && (
                          <span className="px-2 py-0.5 bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] rounded text-xs font-bold">
                            👑 PREMIUM
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-white/60">Goth · 19 ans</p>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-[#ff006e] to-[#ff4d8d] px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
                    <span>+</span> Suivre
                  </button>
                </div>
              </div>

              {/* Donation Goal */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      🎯 {donationGoal.title}
                    </h3>
                    <p className="text-white/60 text-sm">{donationGoal.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#ff006e]">
                      €{donationGoal.current.toFixed(2)} <span className="text-white/40 text-sm">/ €{donationGoal.target.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-white/50">Termine le {new Date(donationGoal.endsAt).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>
                <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] transition-all duration-500"
                    style={{ width: `${Math.min(goalPercentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-white/50">
                  <span>0%</span>
                  <span className="text-[#ff006e] font-semibold">{goalPercentage.toFixed(0)}%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Tip Menu */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  💝 Menu de Tips
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {tipMenu.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedTip(item);
                        setCustomAmount(item.price.toString());
                        setShowTipModal(true);
                      }}
                      className="bg-white/5 border border-white/10 rounded-xl p-4 text-left hover:border-[#ff006e]/50 hover:bg-white/10 transition-all group"
                    >
                      <div className="aspect-square bg-gradient-to-br from-[#ff006e]/20 to-[#8338ec]/20 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                      <p className="text-xs text-white/60 mb-2 line-clamp-2">{item.description}</p>
                      <div className="text-lg font-bold text-[#ff006e]">€{item.price.toFixed(2)}</div>
                    </button>
                  ))}
                </div>
                
                {/* Custom Tip Button */}
                <button
                  onClick={() => {
                    setSelectedTip(null);
                    setCustomAmount('');
                    setShowTipModal(true);
                  }}
                  className="w-full mt-4 neon-button py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  ✨ Tip personnalisé
                </button>
              </div>
            </div>

            {/* Sidebar - Chat & Recent Tips */}
            <div className="lg:col-span-1">
              {/* Recent Tips */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-4">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  💰 Tips récents
                </h3>
                <div className="space-y-3">
                  {recentTips.map((tip) => (
                    <div key={tip.id} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#ff006e] to-[#8338ec] rounded-full flex items-center justify-center text-sm font-bold">
                        {tip.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm">{tip.username}</span>
                          <span className="text-[#ff006e] font-bold text-sm">€{tip.amount.toFixed(2)}</span>
                        </div>
                        {tip.message && (
                          <p className="text-xs text-white/60 mt-1">{tip.message}</p>
                        )}
                        <p className="text-xs text-white/40 mt-0.5">{tip.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Placeholder */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex-1 flex flex-col">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  💬 Chat
                </h3>
                <div className="flex-1 bg-black/20 rounded-lg p-3 mb-3 min-h-[300px] flex items-center justify-center">
                  <p className="text-white/40 text-sm text-center">
                    Connectez-vous pour participer au chat !
                  </p>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Envoyer un message..."
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:border-[#ff006e] outline-none"
                  />
                  <button className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-lg font-semibold">
                    ➤
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">
                {selectedTip ? `Tip: ${selectedTip.name}` : 'Tip personnalisé'}
              </h3>
              <button
                onClick={() => setShowTipModal(false)}
                className="text-white/60 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Amount */}
              <div>
                <label className="block text-sm font-medium mb-2">Montant (€)</label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-lg focus:border-[#ff006e] outline-none"
                  placeholder="5.00"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">Message (optionnel)</label>
                <textarea
                  value={tipMessage}
                  onChange={(e) => setTipMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none resize-none h-24"
                  placeholder="Ajoutez un message à votre tip..."
                />
              </div>

              {/* Quick Amounts */}
              <div className="flex gap-2 flex-wrap">
                {[5, 10, 20, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setCustomAmount(amount.toString())}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      customAmount === amount.toString()
                        ? 'bg-gradient-to-r from-[#ff006e] to-[#8338ec]'
                        : 'bg-white/5 border border-white/10 hover:border-[#ff006e]/50'
                    }`}
                  >
                    €{amount}
                  </button>
                ))}
              </div>

              {/* Submit Button */}
              <button
                onClick={() => {
                  setShowTipModal(false);
                  alert(`Tip de €${customAmount} envoyé ! 🎉`);
                }}
                disabled={!customAmount || parseFloat(customAmount) < 1}
                className="w-full bg-gradient-to-r from-[#ff006e] to-[#ff4d8d] py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                💝 Envoyer le Tip
              </button>
            </div>
          </div>
        </div>
      )}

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
