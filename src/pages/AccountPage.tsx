import { useState } from "react";
import { Link } from "react-router-dom";
import { Package, Heart, Award, Settings, LogOut, ChevronRight, Zap } from "lucide-react";

const tabs = [
  { id: "orders", label: "Mes commandes", icon: Package },
  { id: "wishlist", label: "Liste de souhaits", icon: Heart },
  { id: "credits", label: "EcoCredits", icon: Award },
  { id: "settings", label: "Paramètres", icon: Settings },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders");
  const [isLogin, setIsLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", name: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-lg border border-gray-100">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#00D4AA] rounded-xl flex items-center justify-center mx-auto mb-3">
              <Zap size={24} className="text-black" fill="currentColor" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">
              {isLogin ? "Connexion" : "Créer un compte"}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {isLogin ? "Accédez à votre compte EcoFlow" : "Rejoignez la communauté EcoFlow"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nom complet</label>
                <input
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                required
                placeholder="votre@email.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Mot de passe</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
              />
            </div>
            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-xs text-[#00D4AA] hover:underline">
                  Mot de passe oublié ?
                </button>
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-[#00D4AA] hover:bg-[#00b891] text-white py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.01]"
            >
              {isLogin ? "Se connecter" : "Créer mon compte"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              {isLogin ? (
                <>Pas encore de compte ? <span className="text-[#00D4AA] font-semibold">S'inscrire</span></>
              ) : (
                <>Déjà un compte ? <span className="text-[#00D4AA] font-semibold">Se connecter</span></>
              )}
            </button>
          </div>

          {!isLogin && (
            <div className="mt-6 bg-[#00D4AA]/5 border border-[#00D4AA]/20 rounded-xl p-4">
              <h4 className="font-bold text-sm text-gray-900 mb-2">Avantages membres :</h4>
              <div className="space-y-1.5">
                {[
                  "Gagnez des EcoCredits à chaque achat",
                  "Accès aux offres exclusives membres",
                  "Historique et suivi de commandes",
                  "Assistance client prioritaire",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-[#00D4AA] rounded-full" />
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link to="/" className="hover:text-gray-700">Accueil</Link>
          <ChevronRight size={12} />
          <span className="text-gray-700 font-medium">Mon Compte</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* User card */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00D4AA] to-teal-600 rounded-full flex items-center justify-center text-white font-black">
                  JD
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{form.name || "Jean Dupont"}</div>
                  <div className="text-xs text-gray-400">{form.email || "jean@example.com"}</div>
                </div>
              </div>
              {/* EcoCredits */}
              <div className="bg-gradient-to-r from-[#00D4AA]/10 to-teal-50 rounded-xl p-3 border border-[#00D4AA]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-black text-gray-900">2 450</div>
                    <div className="text-xs text-gray-500">EcoCredits disponibles</div>
                  </div>
                  <Award size={24} className="text-[#00D4AA]" />
                </div>
              </div>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all ${
                    activeTab === id
                      ? "bg-[#00D4AA]/10 text-[#00D4AA] border-l-2 border-[#00D4AA]"
                      : "text-gray-600 hover:bg-gray-50 border-l-2 border-transparent"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
              <button
                onClick={() => setLoggedIn(false)}
                className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-red-500 hover:bg-red-50 border-l-2 border-transparent transition-colors"
              >
                <LogOut size={16} />
                Déconnexion
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {activeTab === "orders" && (
              <div className="space-y-4">
                <h2 className="text-xl font-black text-gray-900">Mes Commandes</h2>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  {[
                    { id: "#EC2024-001", date: "15 Déc 2024", product: "EcoFlow DELTA 3 Classic", status: "Livré", amount: "699 €", statusColor: "text-green-600 bg-green-50" },
                    { id: "#EC2024-002", date: "28 Nov 2024", product: "Panneau Solaire 220W", status: "En transit", amount: "249 €", statusColor: "text-blue-600 bg-blue-50" },
                    { id: "#EC2024-003", date: "10 Nov 2024", product: "Kit Solaire STREAM", status: "Traitement", amount: "899 €", statusColor: "text-orange-600 bg-orange-50" },
                  ].map((order, i) => (
                    <div key={order.id} className={`p-5 ${i > 0 ? "border-t border-gray-50" : ""}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-bold text-sm text-gray-900">{order.id}</span>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${order.statusColor}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">{order.product}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{order.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-gray-900">{order.amount}</div>
                          <button className="text-xs text-[#00D4AA] hover:underline mt-1">Voir détails</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "credits" && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6">EcoCredits</h2>
                <div className="bg-gradient-to-r from-[#00D4AA] to-teal-500 rounded-2xl p-8 text-white mb-6">
                  <div className="text-5xl font-black mb-1">2 450</div>
                  <div className="text-white/80 text-sm">EcoCredits disponibles</div>
                  <div className="mt-4 text-xs text-white/60">1 EcoCredit = 0.01 € de réduction</div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Comment gagner plus de crédits ?</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Achat de produits", credits: "+100 crédits par tranche de 100€" },
                      { action: "Laisser un avis", credits: "+50 crédits" },
                      { action: "Parrainer un ami", credits: "+200 crédits" },
                      { action: "S'inscrire à la newsletter", credits: "+25 crédits" },
                    ].map(({ action, credits }) => (
                      <div key={action} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <span className="text-sm text-gray-600">{action}</span>
                        <span className="text-sm font-bold text-[#00D4AA]">{credits}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6">Liste de Souhaits</h2>
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <Heart size={48} className="text-gray-200 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Votre liste est vide</h3>
                  <p className="text-gray-500 text-sm mb-6">Ajoutez des produits à votre liste de souhaits</p>
                  <Link
                    to="/stations"
                    className="inline-flex items-center gap-2 bg-[#00D4AA] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
                  >
                    Découvrir nos produits <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6">Paramètres du compte</h2>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Prénom</label>
                      <input defaultValue="Jean" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA]" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nom</label>
                      <input defaultValue="Dupont" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email</label>
                    <input defaultValue={form.email || "jean@example.com"} type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Téléphone</label>
                    <input defaultValue="+33 6 12 34 56 78" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA]" />
                  </div>
                  <div className="pt-2">
                    <button className="bg-[#00D4AA] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors">
                      Sauvegarder les modifications
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
