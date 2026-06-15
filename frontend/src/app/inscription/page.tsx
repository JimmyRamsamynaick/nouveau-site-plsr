'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function SignUpPage() {
  const router = useRouter();
  const { register } = useDemoApp();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "CLIENT" as "CLIENT" | "CREATOR",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    setIsLoading(true);

    try {
      const user = register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      window.setTimeout(() => {
        router.push(user.role === "CREATOR" ? "/creator/dashboard" : "/");
      }, 250);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Impossible de creer le compte.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SiteShell contentClassName="py-12 flex items-center justify-center">
      <div className="w-full">
        <div className="max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Rejoins la communauté</h1>
            <p className="text-white/60">
              Cree un compte, poste des stories et lance un live si tu es
              createur.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Je suis...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "CLIENT" })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.role === "CLIENT"
                      ? 'bg-gradient-to-r from-[#ff006e] to-[#8338ec]'
                      : 'bg-white/5 border border-white/10 hover:border-white/30'
                  }`}
                >
                  Fan
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "CREATOR" })}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.role === "CREATOR"
                      ? 'bg-gradient-to-r from-[#ff006e] to-[#8338ec]'
                      : 'bg-white/5 border border-white/10 hover:border-white/30'
                  }`}
                >
                  Créateur
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Nom d&apos;utilisateur</label>
              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                placeholder="tonpseudo"
              />
            </div>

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

            {errorMessage && (
              <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] py-4 rounded-xl font-semibold text-lg shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Inscription...' : "S'inscrire"}
            </button>

            <div className="mt-6 text-center text-sm text-white/60">
              Deja un compte ?{" "}
              <Link href="/connexion" className="text-[#ff006e] hover:underline">
                Se connecter
              </Link>
            </div>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/65">
            <p>
              Les comptes createurs ont acces au tableau de bord, au lancement
              de live et a la publication de stories de 24h.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
