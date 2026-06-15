'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { useDemoApp } from "@/hooks/use-demo-app";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useDemoApp();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const user = login(formData);

      window.setTimeout(() => {
        router.push(user.role === "CREATOR" ? "/creator/dashboard" : "/");
      }, 250);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Impossible de se connecter.",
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
            <h1 className="text-3xl font-bold mb-2">Content de te revoir</h1>
            <p className="text-white/60">
              Connecte-toi pour gerer ton compte, tes stories et tes lives.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8">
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

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium">Mot de passe</label>
                <span className="text-sm text-white/40">Compte demo accepte</span>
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
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>

            <div className="mt-6 text-center text-sm text-white/60">
              Pas encore de compte ?{" "}
              <Link href="/inscription" className="text-[#ff006e] hover:underline">
                S&apos;inscrire
              </Link>
            </div>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/65">
            <p className="font-semibold text-white">Comptes demo</p>
            <p className="mt-2">Createur : lexie@plsr.local / demo12345</p>
            <p>Client : kenzo@plsr.local / demo12345</p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
