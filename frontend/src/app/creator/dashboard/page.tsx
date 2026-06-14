'use client';

import { useState } from 'react';

export default function CreatorDashboard() {
  const [contentType, setContentType] = useState<'PHOTO' | 'VIDEO' | 'PACK'>('PHOTO');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<'content' | 'tip-menu' | 'goals'>('content');

  // Tip Menu State
  const [tipMenuItems, setTipMenuItems] = useState([
    { id: 1, name: "Sourire 😊", description: "Je vous ferai un beau sourire", price: 5, isActive: true },
    { id: 2, name: "Bisou 💋", description: "Un bisou sensuel pour vous", price: 10, isActive: true },
    { id: 3, name: "Danse 💃", description: "Je danse pour vous pendant 1 minute", price: 20, isActive: true }
  ]);
  const [showAddTipModal, setShowAddTipModal] = useState(false);
  const [newTipName, setNewTipName] = useState('');
  const [newTipDescription, setNewTipDescription] = useState('');
  const [newTipPrice, setNewTipPrice] = useState('');

  // Donation Goal State
  const [goals, setGoals] = useState([
    { id: 1, title: "Nouveau jouet ! 🎁", description: "Aidez-moi à acheter un nouveau vibromasseur", target: 500, current: 287.50, isActive: true }
  ]);
  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDescription, setNewGoalDescription] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement content upload logic
    alert('Contenu en cours de publication ! (Demo)');
  };

  const addTipMenuItem = () => {
    if (!newTipName || !newTipPrice) return;
    const newItem = {
      id: Date.now(),
      name: newTipName,
      description: newTipDescription,
      price: parseFloat(newTipPrice),
      isActive: true
    };
    setTipMenuItems([...tipMenuItems, newItem]);
    setShowAddTipModal(false);
    setNewTipName('');
    setNewTipDescription('');
    setNewTipPrice('');
  };

  const addGoal = () => {
    if (!newGoalTitle || !newGoalTarget) return;
    const newGoal = {
      id: Date.now(),
      title: newGoalTitle,
      description: newGoalDescription,
      target: parseFloat(newGoalTarget),
      current: 0,
      isActive: true
    };
    setGoals([...goals, newGoal]);
    setShowAddGoalModal(false);
    setNewGoalTitle('');
    setNewGoalDescription('');
    setNewGoalTarget('');
  };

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
              <a href="/" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition">
                Accueil
              </a>
              <a href="/explore" className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white transition">
                Explorer
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">
            <span className="animate-glow-pink">Tableau de bord</span> créateur
          </h1>

          {/* Go Live Section */}
          <div className="bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-3xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <h2 className="text-2xl font-bold">Commencer un Live</h2>
                </div>
                <p className="text-white/70">
                  Connectez avec vos fans en direct, interagissez et gagnez des tips !
                </p>
              </div>
              <button className="bg-gradient-to-r from-red-500 to-pink-500 px-8 py-4 rounded-xl text-lg font-bold shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                📹 Go Live
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Stats Cards */}
            <div className="lg:col-span-3 grid md:grid-cols-5 gap-4 mb-8">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-[#ff006e]">€1,234.56</div>
                <div className="text-white/60 text-sm">Revenus ce mois</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-green-400">€892.50</div>
                <div className="text-white/60 text-sm">Tips ce mois</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold">156</div>
                <div className="text-white/60 text-sm">Ventes totales</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold">44</div>
                <div className="text-white/60 text-sm">Contenus publiés</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-green-400">12</div>
                <div className="text-white/60 text-sm">Heures de live</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="lg:col-span-3 flex gap-2 mb-6">
              {[
                { id: 'content', label: '📦 Contenu', color: 'from-[#ff006e] to-[#8338ec]' },
                { id: 'tip-menu', label: '💝 Menu Tips', color: 'from-[#00f5ff] to-[#3a86ff]' },
                { id: 'goals', label: '🎯 Donation Goals', color: 'from-[#ffbe0b] to-[#ff006e]' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    activeTab === tab.id
                      ? `bg-gradient-to-r ${tab.color} shadow-lg`
                      : 'bg-white/5 border border-white/10 hover:border-white/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'content' && (
              <div className="lg:col-span-3">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <h2 className="text-2xl font-bold mb-6">Publier un nouveau contenu</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Content Type */}
                    <div>
                      <label className="block text-sm font-medium mb-3">Type de contenu</label>
                      <div className="flex gap-4">
                        {[
                          { value: 'PHOTO', label: '📷 Photo', color: 'from-[#ff006e] to-[#8338ec]' },
                          { value: 'VIDEO', label: '🎬 Vidéo', color: 'from-[#00f5ff] to-[#3a86ff]' },
                          { value: 'PACK', label: '📦 Pack', color: 'from-[#ffbe0b] to-[#ff006e]' }
                        ].map((type) => (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setContentType(type.value as any)}
                            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                              contentType === type.value
                                ? `bg-gradient-to-r ${type.color} shadow-lg`
                                : 'bg-white/5 border border-white/10 hover:border-white/30'
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Titre</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors"
                        placeholder="Ex: Ma nouvelle photo shoot"
                        required
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors h-32 resize-none"
                        placeholder="Décris ton contenu..."
                      />
                    </div>

                    {/* Price & Free Toggle */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Prix (€)</label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          disabled={isFree}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none transition-colors disabled:opacity-50"
                          placeholder="4.99"
                        />
                      </div>
                      <div className="flex items-end">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isFree}
                            onChange={(e) => {
                              setIsFree(e.target.checked);
                              if (e.target.checked) setPrice('0');
                            }}
                            className="w-5 h-5 rounded accent-[#ff006e]"
                          />
                          <span className="text-sm">Contenu gratuit</span>
                        </label>
                      </div>
                    </div>

                    {/* Thumbnail Upload */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Miniature</label>
                      <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-[#ff006e]/50 transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                          className="hidden"
                          id="thumbnail"
                        />
                        <label htmlFor="thumbnail" className="cursor-pointer">
                          {thumbnail ? (
                            <div>
                              <div className="text-green-400 mb-2">✅ {thumbnail.name}</div>
                              <span className="text-sm text-white/60">Cliquez pour changer</span>
                            </div>
                          ) : (
                            <div>
                              <div className="text-4xl mb-2">🖼️</div>
                              <div className="text-sm text-white/60">Cliquez pour télécharger une image</div>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Fichier principal</label>
                      <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-[#ff006e]/50 transition-colors">
                        <input
                          type="file"
                          accept={contentType === 'VIDEO' ? 'video/*' : 'image/*,application/zip'}
                          onChange={(e) => setFile(e.target.files?.[0] || null)}
                          className="hidden"
                          id="file"
                          required
                        />
                        <label htmlFor="file" className="cursor-pointer">
                          {file ? (
                            <div>
                              <div className="text-green-400 mb-2">✅ {file.name}</div>
                              <span className="text-sm text-white/60">Cliquez pour changer</span>
                            </div>
                          ) : (
                            <div>
                              <div className="text-4xl mb-2">📁</div>
                              <div className="text-sm text-white/60">
                                {contentType === 'VIDEO' ? 'Téléchargez votre vidéo' : 
                                 contentType === 'PACK' ? 'Téléchargez votre fichier ZIP' : 
                                 'Téléchargez votre image'}
                              </div>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] py-4 rounded-xl text-lg font-semibold shadow-lg shadow-[#ff006e]/30 hover:shadow-[#ff006e]/50 transition-all hover:scale-[1.02]"
                    >
                      Publier le contenu
                    </button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'tip-menu' && (
              <div className="lg:col-span-3">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Menu de Tips</h2>
                    <button
                      onClick={() => setShowAddTipModal(true)}
                      className="bg-gradient-to-r from-[#ff006e] to-[#8338ec] px-6 py-3 rounded-xl font-semibold shadow-lg"
                    >
                      + Ajouter un Tip
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tipMenuItems.map((item) => (
                      <div key={item.id} className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-bold">{item.name}</h4>
                          <div className="text-lg font-bold text-[#ff006e]">€{item.price.toFixed(2)}</div>
                        </div>
                        <p className="text-sm text-white/60 mb-4">{item.description}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setTipMenuItems(tipMenuItems.map(i => 
                                i.id === item.id ? { ...i, isActive: !i.isActive } : i
                              ));
                            }}
                            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                              item.isActive ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/60'
                            }`}
                          >
                            {item.isActive ? '✅ Actif' : '⏸️ Inactif'}
                          </button>
                          <button
                            onClick={() => {
                              setTipMenuItems(tipMenuItems.filter(i => i.id !== item.id));
                            }}
                            className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm font-semibold hover:bg-red-500/30"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'goals' && (
              <div className="lg:col-span-3">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Donation Goals</h2>
                    <button
                      onClick={() => setShowAddGoalModal(true)}
                      className="bg-gradient-to-r from-[#ffbe0b] to-[#ff006e] px-6 py-3 rounded-xl font-semibold shadow-lg"
                    >
                      + Nouveau Goal
                    </button>
                  </div>

                  <div className="space-y-6">
                    {goals.map((goal) => {
                      const percentage = (goal.current / goal.target) * 100;
                      return (
                        <div key={goal.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="font-bold text-lg">{goal.title}</h4>
                              <p className="text-sm text-white/60">{goal.description}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setGoals(goals.map(g => 
                                    g.id === goal.id ? { ...g, isActive: !g.isActive } : g
                                  ));
                                }}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                                  goal.isActive ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/60'
                                }`}
                              >
                                {goal.isActive ? '✅ Actif' : '⏸️ Inactif'}
                              </button>
                              <button
                                onClick={() => {
                                  setGoals(goals.filter(g => g.id !== goal.id));
                                }}
                                className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm font-semibold hover:bg-red-500/30"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                          <div className="mb-2">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-white/60">€{goal.current.toFixed(2)}</span>
                              <span className="font-bold text-[#ff006e]">€{goal.target.toFixed(2)}</span>
                            </div>
                            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#ff006e] to-[#ffbe0b] transition-all"
                                style={{ width: `${Math.min(percentage, 100)}%` }}
                              ></div>
                            </div>
                            <div className="text-right text-xs text-white/50 mt-1">
                              {percentage.toFixed(0)}% complété
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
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

      {/* Add Tip Menu Modal */}
      {showAddTipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Ajouter au Menu de Tips</h3>
              <button
                onClick={() => setShowAddTipModal(false)}
                className="text-white/60 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nom</label>
                <input
                  type="text"
                  value={newTipName}
                  onChange={(e) => setNewTipName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none"
                  placeholder="Ex: Danse 💃"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newTipDescription}
                  onChange={(e) => setNewTipDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none resize-none h-24"
                  placeholder="Décris ce que tu fais pour ce tip..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Prix (€)</label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={newTipPrice}
                  onChange={(e) => setNewTipPrice(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none text-lg"
                  placeholder="5.00"
                />
              </div>

              <button
                onClick={addTipMenuItem}
                disabled={!newTipName || !newTipPrice}
                className="w-full bg-gradient-to-r from-[#ff006e] to-[#8338ec] py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ✅ Ajouter au Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddGoalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Nouveau Donation Goal</h3>
              <button
                onClick={() => setShowAddGoalModal(false)}
                className="text-white/60 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Titre</label>
                <input
                  type="text"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none"
                  placeholder="Ex: Nouveau jouet ! 🎁"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={newGoalDescription}
                  onChange={(e) => setNewGoalDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none resize-none h-24"
                  placeholder="Décris ce pour quoi tu collectes l'argent..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Objectif (€)</label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#ff006e] outline-none text-lg"
                  placeholder="500.00"
                />
              </div>

              <button
                onClick={addGoal}
                disabled={!newGoalTitle || !newGoalTarget}
                className="w-full bg-gradient-to-r from-[#ffbe0b] to-[#ff006e] py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ✅ Créer le Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
