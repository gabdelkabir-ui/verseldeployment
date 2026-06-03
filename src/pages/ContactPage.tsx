import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Mail, Phone, Clock, MapPin, MessageCircle, Check } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "support@ecoflow.com",
      sub: "Réponse sous 24h",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: MessageCircle,
      title: "Chat en direct",
      value: "Disponible sur notre site",
      sub: "Lun-Sam 9h-18h",
      color: "bg-[#00D4AA]/10 text-[#00D4AA]",
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: "+33 1 80 83 12 00",
      sub: "Lun-Ven 9h-18h",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: MapPin,
      title: "Siège social",
      value: "Shenzhen, Guangdong, Chine",
      sub: "Bureau Europe : Allemagne",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const subjects = [
    "Question sur un produit",
    "Suivi de commande",
    "Retour / Remboursement",
    "Problème technique",
    "Garantie",
    "Partenariat",
    "Autre",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <Link to="/" className="hover:text-white">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Contact</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Contactez-nous</h1>
          <p className="text-white/60 text-base max-w-xl">
            Notre équipe est à votre disposition pour répondre à toutes vos questions sur nos produits et services.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact Methods */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {contactMethods.map(({ icon: Icon, title, value, sub, color }) => (
            <div key={title} className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow text-center">
              <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{title}</h3>
              <p className="text-sm text-gray-600 font-medium">{value}</p>
              <p className="text-xs text-gray-400 mt-1">{sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-black text-gray-900 mb-6">Envoyer un message</h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-100 rounded-3xl p-10 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={28} className="text-green-600" />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2">Message envoyé !</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Merci pour votre message. Notre équipe vous répondra dans les 24 heures.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="text-[#00D4AA] text-sm font-semibold hover:underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nom complet *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Jean Dupont"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="jean@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Sujet *</label>
                  <select
                    required
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors bg-white"
                  >
                    <option value="">Sélectionner un sujet</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Décrivez votre demande en détail..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#00D4AA] hover:bg-[#00b891] text-white py-4 rounded-xl font-bold text-sm transition-all hover:scale-[1.01]"
                >
                  Envoyer le message
                </button>
                <p className="text-xs text-gray-400 text-center">
                  En envoyant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">
            {/* Hours */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={20} className="text-[#00D4AA]" />
                <h3 className="font-bold text-gray-900">Horaires du support</h3>
              </div>
              <div className="space-y-2">
                {[
                  { day: "Lundi - Vendredi", hours: "9h00 - 18h00" },
                  { day: "Samedi", hours: "9h00 - 13h00" },
                  { day: "Dimanche", hours: "Fermé" },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-gray-600">{day}</span>
                    <span className="font-semibold text-gray-900">{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">Liens utiles</h3>
              <div className="space-y-2">
                {[
                  { name: "FAQ", href: "/faq" },
                  { name: "Guide de démarrage", href: "/blog" },
                  { name: "Politique de retour", href: "/" },
                  { name: "Suivi de commande", href: "/" },
                  { name: "Garantie", href: "/" },
                ].map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="flex items-center justify-between py-2 text-sm text-gray-600 hover:text-[#00D4AA] transition-colors border-b border-gray-100 last:border-0"
                  >
                    {link.name}
                    <ChevronRight size={14} className="text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* App */}
            <div className="bg-gradient-to-br from-[#00D4AA] to-teal-500 rounded-2xl p-6 text-white">
              <h3 className="font-black text-lg mb-2">Application EcoFlow</h3>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">
                Contrôlez vos appareils, suivez votre consommation et accédez au support directement depuis votre smartphone.
              </p>
              <div className="flex gap-3">
                <div className="bg-black rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-1.5">
                  🍎 App Store
                </div>
                <div className="bg-black rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-1.5">
                  🤖 Google Play
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
