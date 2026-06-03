import { useSearchParams, Link } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Product } from "../data/products";

interface SearchPageProps {
  onAddToCart: (product: Product) => void;
}

export default function SearchPage({ onAddToCart }: SearchPageProps) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gray-50 border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link to="/" className="hover:text-gray-700">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-gray-700">Recherche</span>
          </nav>
          <div className="flex items-center gap-3">
            <Search size={24} className="text-gray-400" />
            <h1 className="text-2xl font-black text-gray-900">
              {results.length} résultat{results.length !== 1 ? "s" : ""} pour{" "}
              <span className="text-[#00D4AA]">"{query}"</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {results.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">Aucun résultat trouvé</h2>
            <p className="text-gray-500 text-sm mb-8">
              Aucun produit ne correspond à votre recherche "{query}"
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/stations"
                className="bg-[#00D4AA] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
              >
                Voir toutes les stations
              </Link>
              <Link
                to="/panneaux"
                className="border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
              >
                Voir les panneaux solaires
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
