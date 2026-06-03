import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft, Star, Plus, Minus, Zap, Shield, RotateCcw, Truck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, whyBuyItems, reviews, blogPosts, faqs, awards, Product } from "../data/products";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface HomePageProps {
  onAddToCart: (product: Product) => void;
}

const heroSlides = [
  {
    id: 1,
    tag: "Nouveau",
    title: "DELTA 3 Classic",
    subtitle: "Station électrique portable 1 kWh au meilleur rapport qualité-prix",
    specs: ["1 800 W | Crête 3 600 W", "LFP 4 000 cycles", "Charge en 1h"],
    price: "699 €",
    oldPrice: "899 €",
    cta: "Découvrir",
    href: "/produits/delta-3-classic",
    bg: "from-slate-900 via-slate-800 to-slate-900",
    accent: "#00D4AA",
    image: "/images/hero-station.jpg",
  },
  {
    id: 2,
    tag: "Vente Flash",
    title: "Kit Solaire STREAM",
    subtitle: "Plug-and-Play — Transformez n'importe quel espace en station solaire",
    specs: ["800 W de puissance", "Installation en minutes", "Application EcoFlow"],
    price: "899 €",
    oldPrice: "1 099 €",
    cta: "Voir la série STREAM",
    href: "/kits",
    bg: "from-emerald-900 via-teal-900 to-slate-900",
    accent: "#10D98A",
    image: "/images/solar-panel.jpg",
  },
  {
    id: 3,
    tag: "Nouveau",
    title: "DELTA Pro Ultra",
    subtitle: "Capacité de 6 kWh à 30 kWh — La solution maison complète",
    specs: ["6 900 W de sortie", "6 kWh extensible à 30 kWh", "Charge 5 000 W"],
    price: "4 999 €",
    oldPrice: "5 999 €",
    cta: "En savoir plus",
    href: "/produits/delta-pro-ultra",
    bg: "from-blue-950 via-blue-900 to-slate-900",
    accent: "#60A5FA",
    image: "/images/hero-station.jpg",
  },
];

const categoryCards = [
  {
    title: "Stations Électriques",
    desc: "Puissance portable pour la maison & l'extérieur",
    href: "/stations",
    bg: "bg-gradient-to-br from-gray-900 to-gray-800",
    emoji: "⚡",
    count: "8 produits",
  },
  {
    title: "Panneaux Solaires",
    desc: "Énergie propre, rendement 25%",
    href: "/panneaux",
    bg: "bg-gradient-to-br from-yellow-900 to-orange-900",
    emoji: "☀️",
    count: "6 modèles",
  },
  {
    title: "Kits Solaires",
    desc: "Solutions clé-en-main pour le balcon",
    href: "/kits",
    bg: "bg-gradient-to-br from-teal-900 to-emerald-900",
    emoji: "🏠",
    count: "4 kits",
  },
  {
    title: "Climatiseurs & Frigo",
    desc: "Confort portable sans installation",
    href: "/accessoires",
    bg: "bg-gradient-to-br from-blue-900 to-cyan-900",
    emoji: "❄️",
    count: "3 appareils",
  },
];

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.filter((p) => p.isNew || p.isPopular).slice(0, 8);
  const saleProducts = products.filter((p) => p.isSale).slice(0, 4);

  // Scroll animations
  const trustSection = useScrollAnimation({ variant: "fade-up" });
  const categorySection = useScrollAnimation({ variant: "fade-up" });
  const featuredSection = useScrollAnimation({ variant: "fade-up" });
  const deltaBanner = useScrollAnimation({ variant: "fade-left" });
  const streamBanner = useScrollAnimation({ variant: "fade-right" });
  const flashSection = useScrollAnimation({ variant: "fade-up" });
  const recondSection = useScrollAnimation({ variant: "fade-up" });
  const whySection = useScrollAnimation({ variant: "fade-up" });
  const awardsSection = useScrollAnimation({ variant: "scale-in", threshold: 0.1 });
  const mediaSection = useScrollAnimation({ variant: "fade-up" });
  const reviewsSection = useScrollAnimation({ variant: "fade-up" });
  const blogSection = useScrollAnimation({ variant: "fade-up" });
  const faqSection = useScrollAnimation({ variant: "fade-up" });
  const ctaSection = useScrollAnimation({ variant: "fade-up" });

  return (
    <div className="min-h-screen bg-white">
      {/* ═══════════════ HERO SLIDER ═══════════════ */}
      <section className="relative overflow-hidden">
        <div
          className="relative h-[560px] md:h-[640px] flex transition-all duration-700"
          style={{ transform: `translateX(-${currentSlide * 100}%)`, width: `${heroSlides.length * 100}%` }}
        >
          {heroSlides.map((slide) => (
            <div
              key={slide.id}
              className={`relative flex-shrink-0 bg-gradient-to-r ${slide.bg}`}
              style={{ width: `${100 / heroSlides.length}%` }}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover opacity-25" />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} opacity-80`} />
              </div>

              {/* Content */}
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                <div className="max-w-xl text-white">
                  <span
                    className="inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-4"
                    style={{ backgroundColor: slide.accent, color: "#000" }}
                  >
                    {slide.tag}
                  </span>
                  <h1 className="text-4xl md:text-6xl font-black mb-3 leading-tight">{slide.title}</h1>
                  <p className="text-base md:text-lg text-white/80 mb-5 leading-relaxed">{slide.subtitle}</p>

                  {/* Specs pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {slide.specs.map((spec) => (
                      <span
                        key={spec}
                        className="text-xs font-semibold bg-white/10 border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Price + CTA */}
                  <div className="flex items-center gap-6">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black">{slide.price}</span>
                        <span className="text-white/50 line-through text-sm">{slide.oldPrice}</span>
                      </div>
                      <p className="text-xs text-white/50 mt-0.5">Livraison gratuite</p>
                    </div>
                    <Link
                      to={slide.href}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-105"
                      style={{ backgroundColor: slide.accent, color: "#000" }}
                    >
                      {slide.cta}
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider controls */}
        <button
          onClick={() => setCurrentSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setCurrentSlide((s) => (s + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all"
        >
          <ChevronRight size={18} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all rounded-full ${
                i === currentSlide ? "w-8 h-2 bg-[#00D4AA]" : "w-2 h-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ═══════════════ TRUST BADGES ═══════════════ */}
      <section ref={trustSection.ref} className={`bg-gray-50 border-b border-gray-100 ${trustSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, text: "Livraison gratuite en France" },
              { icon: Shield, text: "Garantie 5 ans" },
              { icon: RotateCcw, text: "Retour 30 jours" },
              { icon: Zap, text: "Paiement sécurisé" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 py-2">
                <div className="w-8 h-8 bg-[#00D4AA]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#00D4AA]" />
                </div>
                <span className="text-xs font-semibold text-gray-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CATEGORY CARDS ═══════════════ */}
      <section ref={categorySection.ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 ${categorySection.animationClass}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Nos Collections</h2>
            <p className="text-gray-500 mt-1 text-sm">Des solutions pour chaque besoin énergétique</p>
          </div>
          <Link to="/produits" className="text-sm font-semibold text-[#00D4AA] hover:text-[#00b891] flex items-center gap-1">
            Tout voir <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categoryCards.map((cat) => (
            <Link key={cat.title} to={cat.href} className="group block">
              <div
                className={`${cat.bg} rounded-2xl p-6 text-white h-full min-h-[160px] flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300`}
              >
                <div>
                  <div className="text-4xl mb-3">{cat.emoji}</div>
                  <h3 className="font-bold text-base leading-tight mb-1">{cat.title}</h3>
                  <p className="text-white/70 text-xs">{cat.desc}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-white/50">{cat.count}</span>
                  <ChevronRight size={16} className="text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════ FEATURED PRODUCTS ═══════════════ */}
      <section ref={featuredSection.ref} className={`bg-gray-50 py-14 ${featuredSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">Produits Vedettes</h2>
              <p className="text-gray-500 mt-1 text-sm">Nos meilleures ventes et nouveautés</p>
            </div>
            <Link to="/stations" className="text-sm font-semibold text-[#00D4AA] hover:text-[#00b891] flex items-center gap-1">
              Voir tout <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ DELTA PRO ULTRA BANNER ═══════════════ */}
      <section ref={deltaBanner.ref} className={`relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 py-20 ${deltaBanner.animationClass}`}>
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=1400"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <span className="inline-block bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4">
              Nouveau
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
              Station Électrique<br />DELTA Pro Ultra
            </h2>
            <p className="text-white/70 text-base mb-6 leading-relaxed">
              La puissance d'une centrale électrique domestique. Capacité de 6 kWh à 30 kWh,
              sortie de 6 900 W — alimentez toute votre maison en cas de coupure.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {["6 kWh → 30 kWh extensible", "6 900 W de sortie AC", "Charge solaire 5 000 W", "Connexion split-phase"].map((spec) => (
                <div key={spec} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  {spec}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <div>
                <span className="text-3xl font-black text-white">4 999 €</span>
                <span className="text-white/40 line-through text-sm ml-2">5 999 €</span>
              </div>
              <Link
                to="/produits/delta-pro-ultra"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-105"
              >
                En savoir plus <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SOLAR STREAM BANNER ═══════════════ */}
      <section ref={streamBanner.ref} className={`relative overflow-hidden bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-900 py-20 ${streamBanner.animationClass}`}>
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=1400"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-white">
            <span className="inline-block bg-[#00D4AA] text-black text-xs font-bold px-3 py-1.5 rounded-full mb-4">
              🔥 Vente Flash
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
              Kit Solaire<br />EcoFlow STREAM
            </h2>
            <p className="text-white/70 text-base mb-6">
              Plug-and-Play, transformez n'importe quel espace en station solaire.
              Les prix de lancement se terminent bientôt !
            </p>
            <div className="flex items-center gap-6">
              <div>
                <span className="text-3xl font-black">899 €</span>
                <span className="text-white/40 line-through text-sm ml-2">1 099 €</span>
              </div>
              <Link
                to="/kits"
                className="inline-flex items-center gap-2 bg-[#00D4AA] hover:bg-[#00b891] text-black px-7 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-105"
              >
                Voir la série STREAM <ChevronRight size={16} />
              </Link>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 text-white">
            {[
              { val: "800 W", label: "Puissance nominale" },
              { val: "5 min", label: "Installation rapide" },
              { val: "23%", label: "Rendement solaire" },
              { val: "App", label: "Contrôle intelligent" },
            ].map((stat) => (
              <div key={stat.val} className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-black text-[#00D4AA]">{stat.val}</div>
                <div className="text-xs text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FLASH SALE ═══════════════ */}
      <section ref={flashSection.ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 ${flashSection.animationClass}`}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-3 h-8 bg-red-500 rounded-full animate-pulse" />
            <div>
              <h2 className="text-3xl font-black text-gray-900">Ventes Flash</h2>
              <p className="text-gray-500 text-sm mt-0.5">Offres limitées — Ne ratez pas ces prix !</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-bold">
            ⏱ Offres en cours
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {saleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* ═══════════════ RECONDITIONNÉS BANNER ═══════════════ */}
      <section ref={recondSection.ref} className={`bg-gradient-to-r from-gray-100 to-gray-50 py-14 ${recondSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
                ♻️ Reconditionné
              </span>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Produits Reconditionnés</h2>
              <p className="text-gray-600 max-w-md">
                Produits reconditionnés et testés avec soin, aussi performants que neufs et à prix réduit.
                Économisez jusqu'à <strong>899 €</strong>.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-black text-gray-900">-45%</div>
                <div className="text-xs text-gray-500">Économies max</div>
              </div>
              <div className="w-px bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-black text-gray-900">2 ans</div>
                <div className="text-xs text-gray-500">Garantie incluse</div>
              </div>
              <div className="w-px bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-black text-gray-900">100%</div>
                <div className="text-xs text-gray-500">Testé & certifié</div>
              </div>
            </div>
            <Link
              to="/reconditionnes"
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors"
            >
              Voir les reconditionnés <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY ECOFLOW ═══════════════ */}
      <section ref={whySection.ref} className={`py-14 ${whySection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-2">Pourquoi choisir EcoFlow ?</h2>
            <p className="text-gray-500 text-sm">Des avantages exclusifs pour chaque client</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {whyBuyItems.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-2xl p-5 text-center hover:bg-[#00D4AA]/5 hover:border-[#00D4AA] border border-transparent transition-all duration-300"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ AWARDS ═══════════════ */}
      <section ref={awardsSection.ref} className={`bg-black py-12 ${awardsSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-white/50 text-xs font-semibold uppercase tracking-widest mb-8">
            Reconnu par les meilleurs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {awards.map((award) => (
              <div
                key={award.name}
                className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-center hover:bg-white/10 transition-colors"
              >
                <div className="text-[#00D4AA] font-black text-lg">{award.count}</div>
                <div className="text-white/60 text-xs mt-0.5">{award.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ MEDIA LOGOS ═══════════════ */}
      <section ref={mediaSection.ref} className={`py-12 bg-gray-50 ${mediaSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400 text-xs font-semibold uppercase tracking-widest mb-8">
            Recommandé par
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {["Forbes", "Bloomberg", "WSJ", "TIME", "CHIP", "BILD", "CONNECT"].map((media) => (
              <div
                key={media}
                className="text-gray-300 font-black text-xl hover:text-gray-600 transition-colors tracking-tight"
              >
                {media}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ REVIEWS ═══════════════ */}
      <section ref={reviewsSection.ref} className={`py-14 ${reviewsSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-1">Ce que disent nos clients</h2>
            <p className="text-gray-500 text-sm">Plus de 50 000 avis vérifiés — Note moyenne 4.8/5</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00D4AA] to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{review.author}</div>
                    <div className="text-xs text-gray-400">{review.product}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed italic">"{review.text}"</p>
                <div className="mt-3 text-xs text-gray-400">
                  {new Date(review.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/avis"
              className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#00D4AA] text-gray-700 hover:text-[#00D4AA] px-7 py-3 rounded-xl font-semibold text-sm transition-all"
            >
              Voir tous les avis <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ BLOG ═══════════════ */}
      <section ref={blogSection.ref} className={`bg-gray-50 py-14 ${blogSection.animationClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">Guides & Conseils</h2>
              <p className="text-gray-500 mt-1 text-sm">Tout ce que vous devez savoir sur l'énergie portable</p>
            </div>
            <Link to="/blog" className="text-sm font-semibold text-[#00D4AA] hover:text-[#00b891] flex items-center gap-1">
              Voir le blog <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.id} to="/blog" className="group block bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow border border-gray-100">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-[#00D4AA]/10 text-[#00D4AA] font-semibold px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm leading-tight group-hover:text-[#00D4AA] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section ref={faqSection.ref} className={`py-14 ${faqSection.animationClass}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-2">Questions Fréquentes</h2>
            <p className="text-gray-500 text-sm">Tout ce que vous souhaitez savoir sur nos produits</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 transition-colors"
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm text-gray-900 pr-4">{faq.q}</span>
                  <div className={`flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center transition-transform ${openFaq === i ? "rotate-180 bg-[#00D4AA]/10" : ""}`}>
                    {openFaq === i ? (
                      <Minus size={12} className="text-[#00D4AA]" />
                    ) : (
                      <Plus size={12} className="text-gray-500" />
                    )}
                  </div>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 bg-white">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ COMMUNITY CTA ═══════════════ */}
      <section ref={ctaSection.ref} className={`bg-gradient-to-r from-[#00D4AA] to-teal-500 py-16 ${ctaSection.animationClass}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Faites partie de la communauté EcoFlow
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-xl mx-auto">
            Rejoignez plus de 5 millions d'utilisateurs. Gagnez des EcoCredits, bénéficiez d'offres exclusives
            et passez à l'adhésion PLUS pour des récompenses encore plus avantageuses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/compte"
              className="bg-white text-black px-8 py-4 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors"
            >
              Créer un compte gratuit
            </Link>
            <Link
              to="/kits"
              className="bg-black/20 text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-sm hover:bg-black/30 transition-colors"
            >
              Explorer le kit solaire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
