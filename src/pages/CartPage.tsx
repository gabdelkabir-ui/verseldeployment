import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ChevronRight, ShoppingCart, Shield, Truck, RotateCcw } from "lucide-react";
import { Product } from "../data/products";

interface CartItem {
  product: Product;
  qty: number;
}

interface CartPageProps {
  items: CartItem[];
  onUpdate: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartPage({ items, onUpdate, onRemove }: CartPageProps) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={36} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-3">Votre panier est vide</h2>
          <p className="text-gray-500 text-sm mb-8">
            Découvrez nos stations électriques portables et panneaux solaires pour commencer votre aventure énergétique.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/stations"
              className="bg-[#00D4AA] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#00b891] transition-colors"
            >
              Voir les stations électriques
            </Link>
            <Link
              to="/panneaux"
              className="border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
            >
              Panneaux solaires
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link to="/" className="hover:text-gray-700">Accueil</Link>
          <ChevronRight size={12} />
          <span className="text-gray-700 font-medium">Panier</span>
        </nav>
        <h1 className="text-3xl font-black text-gray-900 mb-8">
          Mon Panier <span className="text-gray-400 text-xl font-bold">({items.length} article{items.length > 1 ? "s" : ""})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, qty }) => (
              <div key={product.id} className="bg-white rounded-2xl p-5 border border-gray-100 flex gap-4">
                <Link to={`/produits/${product.id}`} className="flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl bg-gray-100 hover:scale-105 transition-transform"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/produits/${product.id}`} className="font-bold text-gray-900 text-sm hover:text-[#00D4AA] transition-colors line-clamp-2">
                        {product.name}
                      </Link>
                      {product.specs && (
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {product.specs.slice(0, 2).map((s) => (
                            <span key={s} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => onRemove(product.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-gray-400 hover:text-red-500 flex-shrink-0"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty */}
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => qty > 1 ? onUpdate(product.id, qty - 1) : onRemove(product.id)}
                        className="px-3 py-1.5 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={13} className="text-gray-600" />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-bold text-gray-900">{qty}</span>
                      <button
                        onClick={() => onUpdate(product.id, qty + 1)}
                        className="px-3 py-1.5 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={13} className="text-gray-600" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <div className="font-black text-gray-900 text-base">
                        {(product.price * qty).toLocaleString("fr-FR")} €
                      </div>
                      {qty > 1 && (
                        <div className="text-xs text-gray-400">
                          {product.price.toLocaleString("fr-FR")} € / unité
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Trust badges */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Truck, text: "Livraison gratuite", sub: "Dès 100 €" },
                  { icon: Shield, text: "Garantie 5 ans", sub: "Sur tous les produits" },
                  { icon: RotateCcw, text: "Retour 30 jours", sub: "Remboursement facile" },
                ].map(({ icon: Icon, text, sub }) => (
                  <div key={text} className="text-center">
                    <Icon size={18} className="text-[#00D4AA] mx-auto mb-1" />
                    <div className="text-xs font-semibold text-gray-900">{text}</div>
                    <div className="text-xs text-gray-400">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h2 className="font-black text-gray-900 text-lg mb-5">Résumé de commande</h2>

              {/* Promo code */}
              <div className="mb-5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Code promo"
                    className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#00D4AA] transition-colors"
                  />
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                    Appliquer
                  </button>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 py-4 border-t border-b border-gray-100 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Sous-total</span>
                  <span className="font-semibold">{subtotal.toLocaleString("fr-FR")} €</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Livraison</span>
                  <span className={`font-semibold ${shipping === 0 ? "text-green-600" : ""}`}>
                    {shipping === 0 ? "Gratuite" : `${shipping.toFixed(2)} €`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">
                    Livraison gratuite à partir de 100 €
                  </p>
                )}
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="font-black text-gray-900 text-lg">Total TTC</span>
                <span className="font-black text-gray-900 text-2xl">{total.toLocaleString("fr-FR")} €</span>
              </div>

              <button className="w-full bg-[#00D4AA] hover:bg-[#00b891] text-white py-4 rounded-xl font-black text-sm transition-all hover:scale-[1.02] mb-3">
                Passer la commande →
              </button>
              <button className="w-full bg-[#003087] hover:bg-[#002273] text-white py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                <span className="font-black text-yellow-400">Pay</span>
                <span className="text-white font-black">Pal</span>
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                🔒 Paiement 100% sécurisé · SSL
              </p>

              {/* Payment icons */}
              <div className="flex justify-center gap-2 mt-3">
                {["Visa", "MC", "PayPal", "Amex"].map((pm) => (
                  <div key={pm} className="bg-gray-100 rounded px-2 py-1 text-xs font-bold text-gray-500">
                    {pm}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
