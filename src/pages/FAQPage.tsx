import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Plus, Minus, Search } from "lucide-react";

const faqSections = [
  {
    title: "Stations Électriques Portables",
    emoji: "⚡",
    questions: [
      {
        q: "Les stations électriques portables sont-elles sûres à utiliser ?",
        a: "Oui, les stations électriques portables EcoFlow sont sûres, tant que l'on respecte les bonnes pratiques. Il est essentiel de les garder au sec pour éviter tout risque d'électrocution, de vérifier que les câbles ne créent pas d'obstacles au sol et de ne pas dépasser les capacités de l'appareil. Utilisées correctement, elles offrent une alimentation fiable en toute sécurité, que ce soit à la maison ou en déplacement."
      },
      {
        q: "Quelle est la durée de vie d'une station électrique portable EcoFlow ?",
        a: "La durée de vie dépend du modèle et du type de batterie. Les modèles dotés de batteries LiFePO4, comme ceux de la gamme EcoFlow DELTA, offrent jusqu'à 6 500 cycles de charge avant de perdre en capacité. Cela signifie que vous pouvez utiliser votre station pendant 10 ans, voire plus, si vous en prenez soin. C'est un investissement long terme et fiable."
      },
      {
        q: "Combien de temps peut fonctionner une station avant recharge ?",
        a: "Tout dépend de la capacité de la station électrique portable et de la consommation des appareils que vous branchez. Par exemple, une station compacte pourra recharger un smartphone plusieurs fois, tandis qu'une EcoFlow DELTA Pro pourra faire fonctionner un réfrigérateur pendant toute une journée. Plus la puissance des appareils est élevée, plus l'énergie sera consommée rapidement."
      },
      {
        q: "Peut-on recharger la station pendant son utilisation ?",
        a: "Oui, c'est tout à fait possible. Les stations EcoFlow sont conçues pour se recharger tout en alimentant d'autres appareils. Il suffit de veiller à ce que la puissance consommée ne dépasse pas la puissance entrante. Si la sortie est supérieure à l'entrée, la batterie se videra progressivement même si elle est en cours de charge."
      },
      {
        q: "Une station électrique portable EcoFlow est-elle silencieuse ?",
        a: "Les stations électriques portables EcoFlow sont remarquablement silencieuses. Leur niveau sonore moyen est d'environ 45 décibels, soit l'équivalent d'un murmure ou d'une bibliothèque. Contrairement aux générateurs à carburant, elles ne produisent ni bruit agressif ni fumée, ce qui les rend parfaitement adaptées aux environnements intérieurs ou au camping."
      },
    ]
  },
  {
    title: "Panneaux Solaires",
    emoji: "☀️",
    questions: [
      {
        q: "Les panneaux EcoFlow fonctionnent-ils avec des produits tiers ?",
        a: "Tout à fait ! Cependant, vous devez les raccorder avec des connecteurs solaires identiques et utiliser des produits tiers capables de supporter la puissance, la tension et l'intensité des modules EcoFlow. Nous vous recommandons de vérifier la compatibilité avant toute connexion."
      },
      {
        q: "Puis-je raccorder plusieurs panneaux solaires en parallèle ?",
        a: "Absolument ! Si vous souhaitez obtenir plus de puissance, le raccordement en parallèle est possible. Toutefois, vous devez vérifier que vos régulateurs solaires et dispositifs de stockage supportent des courants d'entrée élevés pour connecter plusieurs panneaux en parallèle."
      },
      {
        q: "Quel rendement ont les panneaux solaires EcoFlow ?",
        a: "Nos panneaux solaires les plus récents atteignent un rendement de conversion de 25%, grâce aux cellules solaires TOPcon de dernière génération. Ce taux élevé garantit une production d'énergie maximale, même dans des conditions de faible luminosité ou de températures élevées."
      },
    ]
  },
  {
    title: "Commandes & Livraison",
    emoji: "🚚",
    questions: [
      {
        q: "Quels sont les délais de livraison ?",
        a: "Pour les commandes passées en France métropolitaine, le délai de traitement et de livraison est de 3 à 7 jours ouvrés. Les commandes sont expédiées via des transporteurs fiables et vous recevez un numéro de suivi par email dès l'expédition."
      },
      {
        q: "La livraison est-elle gratuite ?",
        a: "Oui, la livraison est gratuite pour toutes les commandes supérieures à 100 € en France métropolitaine. Pour les commandes inférieures à ce montant, des frais de livraison de 9,99 € s'appliquent."
      },
      {
        q: "Peut-on retourner un produit ?",
        a: "Oui, vous disposez de 30 jours à compter de la réception pour retourner votre produit si vous n'êtes pas satisfait. Le retour est gratuit et le remboursement intégral est effectué sous 5 à 7 jours ouvrés après réception du produit retourné."
      },
    ]
  },
  {
    title: "Garantie & Service",
    emoji: "🛡️",
    questions: [
      {
        q: "Quelle est la garantie sur les produits EcoFlow ?",
        a: "Tous nos produits sont couverts par une garantie constructeur de 5 ans contre les défauts de fabrication. Notre service client est disponible 7j/7 pour vous accompagner en cas de problème. En cas de défaut avéré, nous procédons au remplacement ou à la réparation gratuitement."
      },
      {
        q: "Comment contacter le service client ?",
        a: "Notre service client est disponible par email à support@ecoflow.com, par chat en direct sur notre site, et par téléphone du lundi au vendredi de 9h à 18h. Nous répondons généralement dans les 24 heures."
      },
      {
        q: "Existe-t-il une application mobile EcoFlow ?",
        a: "Oui, l'application EcoFlow est disponible gratuitement sur iOS et Android. Elle vous permet de surveiller l'état de charge de votre station, de contrôler les sorties à distance, de recevoir des notifications et d'accéder à des diagnostics avancés."
      },
    ]
  },
  {
    title: "Paiement",
    emoji: "💳",
    questions: [
      {
        q: "Quels moyens de paiement acceptez-vous ?",
        a: "Nous acceptons les principales cartes bancaires (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, ainsi que le paiement en plusieurs fois via Affirm. Toutes les transactions sont sécurisées par cryptage SSL."
      },
      {
        q: "Le paiement en plusieurs fois est-il disponible ?",
        a: "Oui, nous proposons le paiement en 3, 6 ou 12 fois sans frais via Affirm. Cette option est disponible à partir de 100 € d'achat et sous réserve d'acceptation par l'organisme de crédit."
      },
    ]
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggle = (key: string) => {
    setOpenItems((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const filteredSections = faqSections.map((section) => ({
    ...section,
    questions: section.questions.filter(
      (q) =>
        searchQuery === "" ||
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((s) => s.questions.length > 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-white/40 text-xs mb-6">
            <Link to="/" className="hover:text-white">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">FAQ</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Questions Fréquentes</h1>
          <p className="text-white/60 text-base mb-8">
            Trouvez rapidement les réponses à vos questions sur nos produits et services
          </p>
          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4AA] bg-white shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredSections.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun résultat</h3>
            <p className="text-gray-500 text-sm">Essayez d'autres termes de recherche</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 text-[#00D4AA] text-sm hover:underline"
            >
              Voir toutes les questions
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredSections.map((section) => (
              <div key={section.title}>
                <h2 className="flex items-center gap-3 text-xl font-black text-gray-900 mb-4">
                  <span className="text-2xl">{section.emoji}</span>
                  {section.title}
                </h2>
                <div className="space-y-2">
                  {section.questions.map((item, qi) => {
                    const key = `${section.title}-${qi}`;
                    const isOpen = openItems.includes(key);
                    return (
                      <div
                        key={qi}
                        className="border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 transition-colors"
                      >
                        <button
                          onClick={() => toggle(key)}
                          className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-sm text-gray-900 pr-4">{item.q}</span>
                          <div
                            className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                              isOpen ? "bg-[#00D4AA]/10 rotate-0" : "bg-gray-100"
                            }`}
                          >
                            {isOpen ? (
                              <Minus size={12} className="text-[#00D4AA]" />
                            ) : (
                              <Plus size={12} className="text-gray-500" />
                            )}
                          </div>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 bg-white border-t border-gray-50">
                            <p className="text-sm text-gray-600 leading-relaxed pt-3">{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-14 bg-gradient-to-r from-[#00D4AA]/10 to-teal-50 rounded-3xl p-8 text-center border border-[#00D4AA]/20">
          <h3 className="text-xl font-black text-gray-900 mb-2">Vous n'avez pas trouvé votre réponse ?</h3>
          <p className="text-gray-500 text-sm mb-6">
            Notre équipe est disponible pour vous aider 7j/7
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#00D4AA] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
          >
            Nous contacter <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
