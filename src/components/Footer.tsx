import { Link } from "react-router-dom";
import { Zap, Globe, MessageCircle, Play, Mail, Share2 } from "lucide-react";

const socialLinks = [
  { Icon: Globe, href: "#", label: "Facebook" },
  { Icon: MessageCircle, href: "#", label: "Instagram" },
  { Icon: Share2, href: "#", label: "Twitter" },
  { Icon: Play, href: "#", label: "YouTube" },
  { Icon: Mail, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111] text-gray-300 mt-20">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Restez informé</h3>
              <p className="text-gray-400 text-sm">
                Recevez les dernières offres, actualités et guides EcoFlow directement dans votre boîte mail.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00D4AA] transition-colors"
              />
              <button className="bg-[#00D4AA] hover:bg-[#00b891] text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo & About */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#00D4AA] rounded-sm flex items-center justify-center">
                <Zap size={18} className="text-black" fill="currentColor" />
              </div>
              <span className="text-xl font-black text-white">EcoFlow</span>
            </Link>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Leader des solutions énergétiques portables et renouvelables. Plus de 5 millions d'utilisateurs dans 140 pays.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#00D4AA] hover:text-black transition-all text-gray-400"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Produits */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Produits</h4>
            <ul className="space-y-2.5">
              {[
                { name: "Stations Électriques", href: "/stations" },
                { name: "Panneaux Solaires", href: "/panneaux" },
                { name: "Kits Solaires", href: "/kits" },
                { name: "Climatiseurs Portables", href: "/produits/wave-3" },
                { name: "Réfrigérateurs Portables", href: "/produits/glacier" },
                { name: "Accessoires", href: "/accessoires" },
                { name: "Reconditionnés", href: "/reconditionnes" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-xs text-gray-400 hover:text-[#00D4AA] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Solutions</h4>
            <ul className="space-y-2.5">
              {[
                { name: "Alimentation maison", href: "/" },
                { name: "Camping & Outdoor", href: "/" },
                { name: "Van & Camping-car", href: "/" },
                { name: "Urgences & Secours", href: "/" },
                { name: "Hors-réseau", href: "/" },
                { name: "Kit solaire balcon", href: "/kits" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-xs text-gray-400 hover:text-[#00D4AA] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Aide */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Aide</h4>
            <ul className="space-y-2.5">
              {[
                { name: "Contact", href: "/contact" },
                { name: "FAQ", href: "/faq" },
                { name: "Guide de démarrage", href: "/blog" },
                { name: "Politique de retour", href: "/" },
                { name: "Garantie", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: "Avis clients", href: "/avis" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-xs text-gray-400 hover:text-[#00D4AA] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* EcoFlow */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">EcoFlow</h4>
            <ul className="space-y-2.5">
              {[
                { name: "À propos de nous", href: "/a-propos" },
                { name: "Carrières", href: "/" },
                { name: "EcoCredits", href: "/" },
                { name: "Programme affilié", href: "/" },
                { name: "Trade-In", href: "/" },
                { name: "Presse", href: "/" },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-xs text-gray-400 hover:text-[#00D4AA] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {["Visa", "Mastercard", "PayPal", "Amex", "Affirm"].map((pm) => (
                <div
                  key={pm}
                  className="bg-white/10 border border-white/10 rounded px-3 py-1.5 text-xs text-gray-400 font-medium"
                >
                  {pm}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-500">Certifié</span>
              {["SSL", "IP65", "CE", "FCC"].map((cert) => (
                <div key={cert} className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-gray-500">
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
            <p>© 2024 EcoFlow Technology Inc. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-4">
              {["Politique de confidentialité", "Conditions d'utilisation", "Mentions légales", "Cookies"].map((item) => (
                <Link key={item} to="/" className="hover:text-gray-300 transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
