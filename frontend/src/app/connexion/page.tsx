'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Login data:', formData);
      alert('Connexion réussie ! Redirection...');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-md bg-[#050508]/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] animate-glow-blue"></div>
              <span className="text-xl font-bold animate-glow-pink">PLSR</span>
            </a>
            <div className="flex items-center gap-4">
              <a href="/live" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition flex items-center gap-1">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                Live
              </a>
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition">
                Découvrir
              </a>
              <a href="/inscription" className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-4 py-2 rounded-full text-sm font-medium text-white shadow-lg shadow-[#ff006e]/30">
                S'inscrire
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-12 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Content de te revoir</h1>
            <p className="text-white/60">Connecte-toi à ton compte</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8">
            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="ton@email.com"
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium">Mot de passe</label>
                <a href="#" className="text-sm text-white/60 hover:text-white transition">
                  Mot de passe oublié ?
                </a>
              </div>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] py-4 rounded-xl font-semibold text-lg shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>

            <div className="mt-6 text-center text-sm text-white/60">
              Pas encore de compte ?{' '}
              <a href="/inscription" className="text-[#ff006e] hover:underline">
                S'inscrire
              </a>
            </div>
          </form>
        </div>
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
