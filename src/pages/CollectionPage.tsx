import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { SlidersHorizontal, ChevronRight, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, Product } from "../data/products";

interface CollectionPageProps {
  onAddToCart: (product: Product) => void;
  category?: string;
}

const collectionConfig: Record<string, { title: string; subtitle: string; desc: string; hero: string }> = {
  stations: {
    title: "Stations Électriques Portables",
    subtitle: "Puissance à portée de main, partout, tout le temps",
    desc: "Découvrez notre gamme complète de stations électriques portables EcoFlow. Du camping à l'alimentation domestique de secours, trouvez la station adaptée à vos besoins.",
    hero: "from-slate-900 via-slate-800 to-slate-900",
  },
  panneaux: {
    title: "Panneaux Solaires",
    subtitle: "Énergie propre, rendement maximal",
    desc: "Chargez vos stations avec l'énergie du soleil. Nos panneaux rigides, flexibles et portables s'adaptent à toutes vos aventures.",
    hero: "from-yellow-900 via-orange-900 to-slate-900",
  },
  kits: {
    title: "Kits Solaires",
    subtitle: "Solutions clé-en-main pour votre autonomie énergétique",
    desc: "Des kits solaires complets pour réduire votre facture d'électricité et vivre de manière plus durable.",
    hero: "from-teal-900 via-emerald-900 to-slate-900",
  },
  accessoires: {
    title: "Accessoires & Plus",
    subtitle: "Complétez votre équipement EcoFlow",
    desc: "Climatiseurs portables, réfrigérateurs, chargeurs rapides et plus encore pour une expérience complète.",
    hero: "from-blue-900 via-cyan-900 to-slate-900",
  },
  reconditionnes: {
    title: "Produits Reconditionnés",
    subtitle: "Qualité certifiée, prix réduit",
    desc: "Économisez jusqu'à 45% sur des produits reconditionnés et testés avec le même soin que les neufs.",
    hero: "from-green-900 via-emerald-900 to-slate-900",
  },
};

const sortOptions = [
  { value: "featured", label: "Recommandés" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "rating", label: "Mieux notés" },
  { value: "newest", label: "Nouveautés" },
];

export default function CollectionPage({ onAddToCart, category: propCategory }: CollectionPageProps) {
  const { category: paramCategory } = useParams();
  const category = propCategory || paramCategory || "stations";

  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ onSale: false, isNew: false, maxPrice: 10000 });

  const config = collectionConfig[category] || collectionConfig.stations;

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => p.category === category);

    if (filters.onSale) list = list.filter((p) => p.isSale);
    if (filters.isNew) list = list.filter((p) => p.isNew);
    if (filters.maxPrice < 10000) list = list.filter((p) => p.price <= filters.maxPrice);

    switch (sortBy) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case "newest":
        return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default:
        return list;
    }
  }, [category, sortBy, filters]);

  const allCategories = [
    { id: "stations", label: "Stations Électriques" },
    { id: "panneaux", label: "Panneaux Solaires" },
    { id: "kits", label: "Kits Solaires" },
    { id: "accessoires", label: "Accessoires" },
    { id: "reconditionnes", label: "Reconditionnés" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className={`bg-gradient-to-r ${config.hero} py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">{config.title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">{config.title}</h1>
          <p className="text-white/60 text-base max-w-xl">{config.desc}</p>
          <div className="mt-4 text-white/40 text-sm">{filteredProducts.length} produit{filteredProducts.length > 1 ? "s" : ""}</div>
        </div>
      </div>

      {/* Category nav */}
      <div className="bg-gray-50 border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {allCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/${cat.id}`}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  cat.id === category
                    ? "bg-black text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 transition-colors"
          >
            <SlidersHorizontal size={16} />
            Filtres
            {(filters.onSale || filters.isNew) && (
              <span className="w-2 h-2 bg-[#00D4AA] rounded-full" />
            )}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm text-gray-500 hidden sm:block">
              {filteredProducts.length} résultat{filteredProducts.length > 1 ? "s" : ""}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm font-medium text-gray-700 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#00D4AA] cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 text-sm">Filtres</h3>
              <button
                onClick={() => setFilters({ onSale: false, isNew: false, maxPrice: 10000 })}
                className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1"
              >
                <X size={12} /> Réinitialiser
              </button>
            </div>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.onSale}
                  onChange={(e) => setFilters((f) => ({ ...f, onSale: e.target.checked }))}
                  className="w-4 h-4 accent-[#00D4AA] rounded"
                />
                <span className="text-sm text-gray-700">En promotion</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.isNew}
                  onChange={(e) => setFilters((f) => ({ ...f, isNew: e.target.checked }))}
                  className="w-4 h-4 accent-[#00D4AA] rounded"
                />
                <span className="text-sm text-gray-700">Nouveautés</span>
              </label>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">Prix max :</span>
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={100}
                  value={filters.maxPrice}
                  onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                  className="w-32 accent-[#00D4AA]"
                />
                <span className="text-sm font-bold text-gray-900 w-20">
                  {filters.maxPrice >= 10000 ? "Sans limite" : `${filters.maxPrice.toLocaleString("fr-FR")} €`}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Product grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit trouvé</h3>
            <p className="text-gray-500 text-sm mb-6">Essayez de modifier vos filtres</p>
            <button
              onClick={() => setFilters({ onSale: false, isNew: false, maxPrice: 10000 })}
              className="bg-[#00D4AA] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#00b891] transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}

        {/* FAQ Section for collection */}
        {category === "stations" && (
          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-black text-gray-900 mb-6">
              Qu'est-ce qu'une station électrique portable ?
            </h2>
            <div className="prose prose-sm text-gray-600 max-w-none leading-relaxed">
              <p>
                Une station électrique portable est un système de batterie compact, facile à utiliser et rechargeable
                qui stocke l'énergie provenant de prises de courant ou de panneaux solaires pour alimenter des appareils
                n'importe où. Elle fonctionne silencieusement, ne produit pas de fumées et alimente tous vos équipements,
                des téléphones aux gros électroménagers.
              </p>
              <p className="mt-4">
                La station électrique portable est idéale pour l'alimentation de secours domestique, le camping,
                les véhicules de loisirs, les urgences, les besoins hors réseau ou les onduleurs.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
