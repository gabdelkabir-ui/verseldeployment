import { Link } from "react-router-dom";
import { ChevronRight, Award, Users, Globe, Cpu } from "lucide-react";
import { awards } from "../data/products";

const stats = [
  { icon: Users, val: "5M+", label: "Utilisateurs mondiaux", color: "text-[#00D4AA]" },
  { icon: Globe, val: "140+", label: "Pays & régions", color: "text-blue-400" },
  { icon: Cpu, val: "1 129", label: "Brevets déposés", color: "text-purple-400" },
  { icon: Award, val: "60+", label: "Partenaires mondiaux", color: "text-orange-400" },
];

const timeline = [
  { year: "2017", title: "Fondation d'EcoFlow", desc: "Fondé par un groupe d'ingénieurs en batteries avec pour vision de révolutionner l'énergie portable." },
  { year: "2018", title: "Lancement de RIVER", desc: "La première station électrique portable EcoFlow arrive sur le marché, bouleversant l'industrie." },
  { year: "2020", title: "Série DELTA", desc: "Lancement de la gamme DELTA, établissant EcoFlow comme leader mondial des stations électriques." },
  { year: "2021", title: "Expansion mondiale", desc: "EcoFlow s'implante dans plus de 80 pays et reçoit le prix TIME Best Inventions." },
  { year: "2022", title: "Énergie maison", desc: "Lancement de solutions d'énergie domestique complètes, DELTA Pro et PowerStream." },
  { year: "2023", title: "N°1 mondial", desc: "EcoFlow devient le leader mondial des solutions de stockage d'énergie domestique intelligentes." },
  { year: "2024", title: "Écosystème connecté", desc: "15+ partenariats avec des marques mondiales pour un écosystème énergétique intégré." },
];

const teamValues = [
  { emoji: "🌱", title: "Durabilité", desc: "Nous créons des solutions qui réduisent l'empreinte carbone et favorisent l'énergie propre pour tous." },
  { emoji: "💡", title: "Innovation", desc: "Avec 1 129 brevets, nous repoussons sans cesse les limites de la technologie énergétique." },
  { emoji: "🤝", title: "Engagement client", desc: "Chaque produit est conçu avec une approche centrée sur l'utilisateur, pour une expérience sans compromis." },
  { emoji: "🌍", title: "Impact mondial", desc: "Présents dans 140 pays, nous œuvrons pour un accès universel à une énergie propre et fiable." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-black overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1400"
            alt="EcoFlow"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">À propos</span>
          </nav>
          <div className="max-w-2xl">
            <span className="inline-block bg-[#00D4AA] text-black text-xs font-bold px-3 py-1.5 rounded-full mb-5">
              Notre Vision
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              POWER A<br />NEW WORLD
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-8 max-w-xl">
              En tant que fournisseur leader de solutions énergétiques écologiques, nous façonnons un avenir
              grâce à des technologies innovantes et à un système de gestion d'énergie domestique intelligent.
            </p>
            <Link
              to="/stations"
              className="inline-flex items-center gap-2 bg-[#00D4AA] text-black px-8 py-4 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-all hover:scale-105"
            >
              Découvrir nos produits <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#00D4AA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, val, label }) => (
              <div key={label} className="text-center">
                <Icon size={28} className="text-black/60 mx-auto mb-3" />
                <div className="text-4xl font-black text-black mb-1">{val}</div>
                <div className="text-sm text-black/70 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                Comment tout<br />a commencé
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-5">
                EcoFlow est né du rêve d'un groupe d'ingénieurs en batteries en 2017. Au milieu de la transition
                mondiale vers les énergies renouvelables, nous ouvrons la voie avec des produits d'alimentation
                portable leaders de l'industrie, de la technologie solaire et des solutions intelligentes
                d'énergie domestique.
              </p>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Notre mission est de donner aux individus et aux familles accès à une énergie propre, fiable et
                abordable, guidés par une approche profondément centrée sur l'utilisateur dans tout ce que nous
                concevons et livrons.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/stations"
                  className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors"
                >
                  Nos produits <ChevronRight size={16} />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700"
                alt="EcoFlow Team"
                className="w-full rounded-3xl object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-black text-white p-6 rounded-2xl">
                <div className="text-3xl font-black text-[#00D4AA]">#1</div>
                <div className="text-xs text-white/70 mt-1">Mondial des solutions<br />de stockage d'énergie</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-3">Nos valeurs</h2>
            <p className="text-gray-500">Ce qui nous guide chaque jour</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamValues.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{value.emoji}</div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-3">Notre histoire</h2>
            <p className="text-gray-500">De la startup à leader mondial</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 -translate-x-1/2" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex gap-6 items-start ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Year bubble */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-[#00D4AA] rounded-full items-center justify-center z-10">
                    <span className="text-xs font-black text-black">{item.year}</span>
                  </div>
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                    <div className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3 mb-2 md:hidden">
                        <div className="w-8 h-8 bg-[#00D4AA] rounded-full flex items-center justify-center">
                          <span className="text-xs font-black text-black">{item.year.slice(2)}</span>
                        </div>
                        <span className="text-xs font-bold text-gray-400">{item.year}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-2">Distinctions & Récompenses</h2>
            <p className="text-white/40 text-sm">Reconnus par les plus grandes institutions mondiales</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {awards.map((award) => (
              <div
                key={award.name}
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-center hover:bg-white/10 transition-all hover:scale-105"
              >
                <div className="text-3xl font-black text-[#00D4AA] mb-1">{award.count}</div>
                <div className="text-white/60 text-xs">{award.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#00D4AA] to-teal-400">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-black mb-4">
            Rejoignez la révolution énergétique
          </h2>
          <p className="text-black/70 text-base mb-8">
            Plus de 5 millions de personnes dans 140 pays font confiance à EcoFlow. Rejoignez-nous.
          </p>
          <Link
            to="/stations"
            className="inline-flex items-center gap-2 bg-black text-white px-10 py-4 rounded-xl font-bold text-sm hover:bg-gray-900 transition-all hover:scale-105"
          >
            Explorer nos produits <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
