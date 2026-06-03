import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import ReviewsPage from "./pages/ReviewsPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import SearchPage from "./pages/SearchPage";
import AccountPage from "./pages/AccountPage";
import { Product } from "./data/products";

interface CartItem {
  product: Product;
  qty: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-[Inter,sans-serif] bg-white">
        <Navbar cartCount={cartCount} />

        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage onAddToCart={addToCart} />} />

            {/* Collections */}
            <Route path="/stations" element={<CollectionPage onAddToCart={addToCart} category="stations" />} />
            <Route path="/panneaux" element={<CollectionPage onAddToCart={addToCart} category="panneaux" />} />
            <Route path="/kits" element={<CollectionPage onAddToCart={addToCart} category="kits" />} />
            <Route path="/accessoires" element={<CollectionPage onAddToCart={addToCart} category="accessoires" />} />
            <Route path="/reconditionnes" element={<CollectionPage onAddToCart={addToCart} category="reconditionnes" />} />
            <Route path="/produits" element={<CollectionPage onAddToCart={addToCart} category="stations" />} />

            {/* Product Detail */}
            <Route path="/produits/:id" element={<ProductDetailPage onAddToCart={addToCart} />} />

            {/* Cart */}
            <Route
              path="/panier"
              element={
                <CartPage
                  items={cartItems}
                  onUpdate={updateQty}
                  onRemove={removeFromCart}
                />
              }
            />

            {/* Info pages */}
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/avis" element={<ReviewsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/compte" element={<AccountPage />} />
            <Route path="/recherche" element={<SearchPage onAddToCart={addToCart} />} />

            {/* Promotions (redirect to stations) */}
            <Route path="/promotions" element={<CollectionPage onAddToCart={addToCart} category="stations" />} />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center bg-white">
                  <div className="text-center max-w-md px-4">
                    <div className="text-8xl font-black text-gray-100 mb-4">404</div>
                    <h2 className="text-2xl font-black text-gray-900 mb-3">Page introuvable</h2>
                    <p className="text-gray-500 text-sm mb-8">
                      La page que vous cherchez n'existe pas ou a été déplacée.
                    </p>
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 bg-[#00D4AA] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
                    >
                      Retour à l'accueil
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
