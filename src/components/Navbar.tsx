import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, User, Menu, X, ChevronDown, Zap } from "lucide-react";
import { navCategories } from "../data/products";

interface NavbarProps {
  cartCount?: number;
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/recherche?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#00D4AA] text-white text-center text-xs py-2 px-4 font-medium">
        <span>🎁 Cadeau gratuit offert — offre à durée limitée. </span>
        <Link to="/promotions" className="underline hover:no-underline font-semibold">
          Collection Promotions : Économisez gros sur l'énergie →
        </Link>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : "border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                  <Zap size={18} className="text-[#00D4AA]" fill="currentColor" />
                </div>
                <span className="text-xl font-black tracking-tight text-black">EcoFlow</span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navCategories.map((cat) => (
                <div
                  key={cat.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(cat.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-black transition-colors rounded-lg hover:bg-gray-50">
                    {cat.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === cat.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  <div
                    className={`absolute top-full left-0 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 transition-all duration-200 ${
                      activeDropdown === cat.label
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    {cat.items.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search size={20} />
              </button>

              {/* Account */}
              <Link
                to="/compte"
                className="hidden sm:flex p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <User size={20} />
              </Link>

              {/* Cart */}
              <Link
                to="/panier"
                className="relative p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#00D4AA] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-gray-100 px-4 py-3 bg-white">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5">
                <Search size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher une station, panneau solaire..."
                  className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400"
                />
                <button type="submit" className="text-sm font-semibold text-[#00D4AA] hover:text-[#00b891]">
                  Rechercher
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            {navCategories.map((cat) => (
              <div key={cat.label} className="border-b border-gray-50">
                <div className="px-4 py-3 text-sm font-semibold text-gray-900 bg-gray-50">
                  {cat.label}
                </div>
                {cat.items.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="block px-6 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            ))}
            <div className="p-4 flex gap-3">
              <Link
                to="/compte"
                className="flex-1 text-center py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileOpen(false)}
              >
                Mon compte
              </Link>
              <Link
                to="/panier"
                className="flex-1 text-center py-2.5 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800"
                onClick={() => setMobileOpen(false)}
              >
                Panier ({cartCount})
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
