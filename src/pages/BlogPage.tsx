import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search, Clock, Calendar } from "lucide-react";
import { blogPosts } from "../data/products";

const allCategories = ["Tous", "Guide d'achat", "Technologie", "Comparatif", "Installation", "Tutoriel"];

const extendedPosts = [
  ...blogPosts,
  {
    id: 7,
    title: "Comment choisir la meilleure station électrique portable pour le camping ?",
    excerpt: "Camping en pleine nature ? Voici tout ce que vous devez savoir pour choisir la station électrique adaptée à vos aventures.",
    image: "https://images.pexels.com/photos/4328296/pexels-photo-4328296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-12-20",
    category: "Guide d'achat",
    readTime: "8 min"
  },
  {
    id: 8,
    title: "EcoFlow RIVER 2 vs RIVER 2 Pro : quelle différence ?",
    excerpt: "Comparaison complète des deux modèles RIVER 2 pour vous aider à choisir la station qui correspond à vos besoins.",
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-12-05",
    category: "Comparatif",
    readTime: "7 min"
  },
  {
    id: 9,
    title: "Installation d'un kit solaire balcon : guide étape par étape",
    excerpt: "Tout savoir sur l'installation d'un kit solaire en balcon pour réduire votre facture d'électricité dès le premier mois.",
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-11-18",
    category: "Installation",
    readTime: "15 min"
  },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = extendedPosts.filter((post) => {
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === "Tous" || post.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const featured = extendedPosts[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Blog</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Guides & Conseils</h1>
          <p className="text-white/60 text-base max-w-xl">
            Tout ce que vous devez savoir sur l'énergie portable, les panneaux solaires et l'autonomie énergétique.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#00D4AA] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        {activeCategory === "Tous" && searchQuery === "" && (
          <Link to="/blog" className="group block mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 bg-gray-900 rounded-3xl overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="aspect-video md:aspect-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <span className="inline-block bg-[#00D4AA] text-black text-xs font-bold px-3 py-1.5 rounded-full mb-4">
                  {featured.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-4 group-hover:text-[#00D4AA] transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-white/40">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {new Date(featured.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {featured.readTime}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun article trouvé</h3>
            <p className="text-gray-500 text-sm">Essayez d'autres mots-clés</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activeCategory === "Tous" && searchQuery === "" ? rest : filtered).map((post) => (
              <Link key={post.id} to="/blog" className="group block bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs bg-[#00D4AA]/10 text-[#00D4AA] font-semibold px-2.5 py-1 rounded-lg">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={11} /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight mb-2 group-hover:text-[#00D4AA] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">
                      {new Date(post.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <span className="text-xs font-semibold text-[#00D4AA] flex items-center gap-1">
                      Lire <ChevronRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-[#00D4AA] to-teal-500 rounded-3xl p-10 text-center">
          <h3 className="text-2xl font-black text-black mb-2">Recevez nos guides par email</h3>
          <p className="text-black/70 text-sm mb-6 max-w-md mx-auto">
            Abonnez-vous à notre newsletter et recevez chaque semaine nos meilleurs conseils sur l'énergie solaire.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-sm focus:outline-none"
            />
            <button className="bg-black text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
