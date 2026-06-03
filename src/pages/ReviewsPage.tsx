import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ChevronRight, ThumbsUp } from "lucide-react";
import { reviews, products } from "../data/products";

const ratingBreakdown = [
  { stars: 5, count: 42150, pct: 84 },
  { stars: 4, count: 6300, pct: 12 },
  { stars: 3, count: 1575, pct: 3 },
  { stars: 2, count: 525, pct: 1 },
  { stars: 1, count: 0, pct: 0 },
];

export default function ReviewsPage() {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const filteredReviews = reviews.filter((r) => {
    if (filter === "all") return true;
    return r.rating === Number(filter);
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <Link to="/" className="hover:text-white">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Avis clients</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Avis Clients</h1>
          <p className="text-white/60 text-base">Plus de 50 000 avis vérifiés de clients EcoFlow</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Overall Rating */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Score global */}
          <div className="bg-gradient-to-br from-[#00D4AA]/10 to-teal-50 rounded-3xl p-8 text-center border border-[#00D4AA]/20">
            <div className="text-7xl font-black text-gray-900 mb-2">4.8</div>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < 5 ? "text-yellow-400 fill-yellow-400" : "text-gray-200"} />
              ))}
            </div>
            <div className="text-sm text-gray-500">Note moyenne sur 50 750 avis</div>
            <div className="mt-4 inline-flex items-center gap-2 bg-[#00D4AA] text-black text-xs font-bold px-3 py-1.5 rounded-full">
              ✓ Avis vérifiés
            </div>
          </div>

          {/* Rating breakdown */}
          <div className="md:col-span-2 bg-gray-50 rounded-3xl p-8">
            <h3 className="font-bold text-gray-900 mb-5">Répartition des notes</h3>
            <div className="space-y-3">
              {ratingBreakdown.map((row) => (
                <button
                  key={row.stars}
                  onClick={() => setFilter(row.stars.toString())}
                  className={`w-full flex items-center gap-3 group ${filter === row.stars.toString() ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
                >
                  <div className="flex items-center gap-1 w-16 flex-shrink-0">
                    <span className="text-sm font-bold text-gray-700">{row.stars}</span>
                    <Star size={13} className="text-yellow-400 fill-yellow-400" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${filter === row.stars.toString() ? "bg-[#00D4AA]" : "bg-yellow-400"}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-sm font-bold text-gray-700">{row.pct}%</span>
                  <span className="w-20 text-right text-xs text-gray-400">{row.count.toLocaleString()}</span>
                </button>
              ))}
            </div>
            {filter !== "all" && (
              <button
                onClick={() => setFilter("all")}
                className="mt-4 text-xs text-[#00D4AA] hover:underline"
              >
                ← Voir tous les avis
              </button>
            )}
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">{filteredReviews.length} avis</span>
            <div className="flex gap-2">
              {["all", "5", "4", "3"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    filter === f ? "bg-black text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f === "all" ? "Tous" : `${f} ★`}
                </button>
              ))}
            </div>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-100 border-0 rounded-xl text-sm font-medium text-gray-700 px-4 py-2.5 focus:outline-none"
          >
            <option value="recent">Les plus récents</option>
            <option value="helpful">Les plus utiles</option>
            <option value="rating-desc">Meilleures notes</option>
            <option value="rating-asc">Notes les plus basses</option>
          </select>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00D4AA] to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{review.author}</div>
                    <div className="text-xs text-gray-400">{review.product}</div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-100 fill-gray-100"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed italic mb-4">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {new Date(review.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                </span>
                <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#00D4AA] transition-colors">
                  <ThumbsUp size={13} /> Utile
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Write a review CTA */}
        <div className="bg-gray-50 rounded-3xl p-10 text-center">
          <h3 className="text-2xl font-black text-gray-900 mb-2">Partagez votre expérience</h3>
          <p className="text-gray-500 text-sm mb-6">Votre avis aide d'autres clients à choisir le bon produit</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/stations"
              className="inline-flex items-center gap-2 bg-[#00D4AA] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
            >
              Voir nos produits <ChevronRight size={16} />
            </Link>
            <button className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl font-bold text-sm hover:border-gray-300 transition-colors">
              Laisser un avis
            </button>
          </div>
        </div>

        {/* Top Products */}
        <div className="mt-14">
          <h2 className="text-2xl font-black text-gray-900 mb-6">Produits les mieux notés</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.filter((p) => p.rating && p.rating >= 4.8).slice(0, 4).map((product) => (
              <Link
                key={product.id}
                to={`/produits/${product.id}`}
                className="group bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover rounded-xl mb-3 group-hover:scale-105 transition-transform"
                />
                <h4 className="font-bold text-xs text-gray-900 mb-1 line-clamp-2">{product.name}</h4>
                <div className="flex items-center gap-1 mb-1">
                  <Star size={11} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-gray-700">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviews?.toLocaleString()})</span>
                </div>
                <div className="text-sm font-black text-gray-900">{product.price.toLocaleString("fr-FR")} €</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
