import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw, ChevronRight, Plus, Minus, Zap, Check } from "lucide-react";
import { products, Product } from "../data/products";
import ProductCard from "../components/ProductCard";

interface ProductDetailPageProps {
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailPage({ onAddToCart }: ProductDetailPageProps) {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);
  const [activeTab, setActiveTab] = useState("specs");

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Produit introuvable</h2>
          <p className="text-gray-500 mb-6">Ce produit n'existe pas ou a été retiré.</p>
          <Link
            to="/stations"
            className="inline-flex items-center gap-2 bg-[#00D4AA] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#00b891] transition-colors"
          >
            Voir tous les produits
          </Link>
        </div>
      </div>
    );
  }

  const images = [product.image, product.image, product.image];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const tabs = [
    { id: "specs", label: "Caractéristiques" },
    { id: "usage", label: "Utilisation" },
    { id: "warranty", label: "Garantie" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link to="/" className="hover:text-gray-700 transition-colors">Accueil</Link>
            <ChevronRight size={12} />
            <Link to={`/${product.category}`} className="hover:text-gray-700 transition-colors capitalize">
              {product.category === "stations" ? "Stations Électriques" :
               product.category === "panneaux" ? "Panneaux Solaires" :
               product.category === "kits" ? "Kits Solaires" : "Produits"}
            </Link>
            <ChevronRight size={12} />
            <span className="text-gray-700 font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ── Left: Image Gallery ── */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative bg-gray-50 rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={images[selectedImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-xl">Nouveau</span>
                )}
                {discount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">-{discount}%</span>
                )}
              </div>
              <button
                onClick={() => setLiked(!liked)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-all"
              >
                <Heart size={18} className={liked ? "text-red-500 fill-red-500" : "text-gray-400"} />
              </button>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImg === i ? "border-[#00D4AA]" : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <img src={img} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ── Right: Product Info ── */}
          <div>
            {/* Category tag */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs bg-[#00D4AA]/10 text-[#00D4AA] font-semibold px-2.5 py-1 rounded-lg capitalize">
                {product.category === "stations" ? "Station Électrique" :
                 product.category === "panneaux" ? "Panneau Solaire" :
                 product.category === "kits" ? "Kit Solaire" : "Accessoire"}
              </span>
              {product.badge && (
                <span className="text-xs bg-black text-white font-bold px-2.5 py-1 rounded-lg">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 leading-tight">{product.name}</h1>
            <p className="text-gray-600 text-base leading-relaxed mb-5">{product.description}</p>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating!) ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews?.toLocaleString()} avis)</span>
                <Link to="/avis" className="text-xs text-[#00D4AA] hover:underline">Voir les avis</Link>
              </div>
            )}

            {/* Specs */}
            {product.specs && product.specs.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {product.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-3 py-2.5">
                    <div className="w-1.5 h-1.5 bg-[#00D4AA] rounded-full flex-shrink-0" />
                    <span className="text-xs font-semibold text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Key features */}
            <div className="bg-gradient-to-r from-[#00D4AA]/5 to-teal-50 rounded-2xl p-5 mb-6 border border-[#00D4AA]/10">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-[#00D4AA]" />
                <span className="font-bold text-sm text-gray-900">Inclus avec votre achat</span>
              </div>
              <div className="space-y-2">
                {[
                  "Câble d'alimentation CA inclus",
                  "Câble de charge pour voiture",
                  "Câble MC4 pour panneaux solaires",
                  "Application EcoFlow gratuite",
                  "Documentation en français",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-gray-600">
                    <Check size={13} className="text-[#00D4AA] flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-4xl font-black text-gray-900">
                {product.price.toLocaleString("fr-FR")} €
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xl text-gray-400 line-through">
                  {product.originalPrice.toLocaleString("fr-FR")} €
                </span>
              )}
              {discount > 0 && (
                <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-1 rounded-lg">
                  Économisez {(product.originalPrice! - product.price).toLocaleString("fr-FR")} €
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 mb-6">TVA incluse · Livraison gratuite</p>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={16} className="text-gray-600" />
                </button>
                <span className="px-4 py-3 font-bold text-gray-900 min-w-[48px] text-center">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={16} className="text-gray-600" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-sm transition-all ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-black text-white hover:bg-gray-800 hover:scale-[1.02]"
                }`}
              >
                <ShoppingCart size={18} />
                {added ? "Ajouté au panier ✓" : "Ajouter au panier"}
              </button>

              <button
                onClick={() => setLiked(!liked)}
                className="p-3.5 border border-gray-200 rounded-xl hover:border-red-200 hover:bg-red-50 transition-all"
              >
                <Heart size={18} className={liked ? "text-red-500 fill-red-500" : "text-gray-400"} />
              </button>
            </div>

            {/* Buy now */}
            <button className="w-full py-3.5 bg-[#00D4AA] hover:bg-[#00b891] text-white rounded-xl font-bold text-sm transition-colors mb-6">
              Acheter maintenant
            </button>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, text: "Livraison gratuite", sub: "En 3-7 jours ouvrés" },
                { icon: Shield, text: "Garantie 5 ans", sub: "Protection complète" },
                { icon: RotateCcw, text: "Retour 30 jours", sub: "Remboursement facile" },
              ].map(({ icon: Icon, text, sub }) => (
                <div key={text} className="text-center p-3 bg-gray-50 rounded-xl">
                  <Icon size={18} className="text-[#00D4AA] mx-auto mb-1.5" />
                  <div className="text-xs font-semibold text-gray-900">{text}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="mt-16">
          <div className="border-b border-gray-100 flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3.5 text-sm font-semibold transition-all border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "border-[#00D4AA] text-[#00D4AA]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 text-base">Spécifications techniques</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Capacité", value: product.capacity || "—" },
                      { label: "Puissance de sortie", value: product.power || "—" },
                      { label: "Type de batterie", value: "LFP (LiFePO4)" },
                      { label: "Cycles de charge", value: "4 000+ cycles" },
                      { label: "Charge solaire max", value: product.power ? "1 000 W" : "—" },
                      { label: "Ports USB-A", value: "2 × USB-A (5V, 2.4A)" },
                      { label: "Ports USB-C", value: "2 × USB-C (5-20V, 5A)" },
                      { label: "Indice de protection", value: "IP44" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50">
                        <span className="text-sm text-gray-500">{label}</span>
                        <span className="text-sm font-semibold text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-4 text-base">Dans la boîte</h3>
                  <div className="space-y-2.5">
                    {[
                      `1 × ${product.name}`,
                      "1 × Câble d'alimentation CA (2 m)",
                      "1 × Câble de charge voiture (1,5 m)",
                      "1 × Câble de charge solaire MC4 (1,5 m)",
                      "1 × Guide de démarrage rapide",
                      "1 × Certificat de garantie",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                        <Check size={14} className="text-[#00D4AA] flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "🏠 À la maison",
                    items: ["Alimentation de secours en cas de coupure", "Réduction de la facture d'électricité", "Compatibilité avec panneaux solaires"],
                  },
                  {
                    title: "🏕️ Plein air & Camping",
                    items: ["Camping et randonnée", "Véhicules de loisirs et vans", "Événements et festivals"],
                  },
                  {
                    title: "🏗️ Usage professionnel",
                    items: ["Chantiers et zones isolées", "Bureau mobile et télétravail", "Équipements médicaux portables"],
                  },
                ].map((section) => (
                  <div key={section.title} className="bg-gray-50 rounded-2xl p-5">
                    <h3 className="font-bold text-gray-900 mb-4 text-sm">{section.title}</h3>
                    <ul className="space-y-2">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-[#00D4AA] rounded-full flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "warranty" && (
              <div className="max-w-2xl">
                <div className="bg-gradient-to-r from-[#00D4AA]/5 to-teal-50 rounded-2xl p-6 border border-[#00D4AA]/10 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield size={24} className="text-[#00D4AA]" />
                    <h3 className="font-black text-gray-900 text-lg">Garantie 5 ans EcoFlow</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Tous nos produits sont couverts par une garantie constructeur de 5 ans. En cas de défaut de fabrication,
                    nous remplaçons ou réparons votre produit gratuitement. Notre service client est disponible 7j/7
                    pour vous accompagner.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    "Garantie contre les défauts de fabrication pendant 5 ans",
                    "Service client disponible 24h/24, 7j/7",
                    "Remplacement ou remboursement sous 30 jours si insatisfaction",
                    "Assistance technique gratuite à vie",
                    "Pièces de rechange disponibles pendant 10 ans",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-gray-600 py-2 border-b border-gray-50">
                      <Check size={16} className="text-[#00D4AA] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-gray-900">Produits similaires</h2>
              <Link
                to={`/${product.category}`}
                className="text-sm font-semibold text-[#00D4AA] hover:text-[#00b891] flex items-center gap-1"
              >
                Voir tout <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
