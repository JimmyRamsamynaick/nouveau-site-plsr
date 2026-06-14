'use client';

import { useState } from 'react';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'CLIENT' as 'CLIENT' | 'CREATOR'
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Sign up data:', formData);
      alert('Inscription réussie ! Redirection...');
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
              <a href="/connexion" className="neon-button px-4 py-2 rounded-full text-sm font-medium text-white">
                Connexion
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-12 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Rejoins la communauté</h1>
            <p className="text-white/60">Crée ton compte gratuitement</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8">
            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Je suis...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'CLIENT' })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.role === 'CLIENT'
                      ? 'bg-gradient-to-r from-[#ff006e] to-[#8338ec]'
                      : 'bg-white/5 border border-white/10 hover:border-white/30'
                  }`}
                >
                  Fan
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'CREATOR' })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.role === 'CREATOR'
                      ? 'bg-gradient-to-r from-[#ff006e] to-[#8338ec]'
                      : 'bg-white/5 border border-white/10 hover:border-white/30'
                  }`}
                >
                  Créateur
                </button>
              </div>
            </div>

            {/* Username */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Nom d'utilisateur</label>
              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="tonpseudo"
              />
            </div>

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
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Mot de passe</label>
              <input
                type="password"
                required
                minLength={8}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Confirmer le mot de passe</label>
              <input
                type="password"
                required
                minLength={8}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] py-4 rounded-xl font-semibold text-lg shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Inscription...' : "S'inscrire"}
            </button>

            <div className="mt-6 text-center text-sm text-white/60">
              Déjà un compte ?{' '}
              <a href="/connexion" className="text-[#ff006e] hover:underline">
                Se connecter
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
