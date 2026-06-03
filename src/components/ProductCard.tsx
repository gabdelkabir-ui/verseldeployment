import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Product } from "../data/products";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/produits/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-gray-200 transition-all duration-300">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-50 aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-lg">
                {product.badge}
              </span>
            )}
            {product.isNew && !product.badge && (
              <span className="bg-[#00D4AA] text-white text-xs font-bold px-2 py-1 rounded-lg">
                Nouveau
              </span>
            )}
            {product.isPopular && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                Populaire
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
          >
            <Heart
              size={15}
              className={liked ? "text-red-500 fill-red-500" : "text-gray-400"}
            />
          </button>

          {/* Add to cart overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              <ShoppingCart size={15} />
              {added ? "Ajouté ✓" : "Ajouter au panier"}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Specs */}
          {product.specs && product.specs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {product.specs.slice(0, 2).map((spec) => (
                <span
                  key={spec}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}

          <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1.5 group-hover:text-[#00D4AA] transition-colors line-clamp-2">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{product.description}</p>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={
                      i < Math.floor(product.rating!)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-200 fill-gray-200"
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">
                {product.rating} ({product.reviews?.toLocaleString()})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-black text-gray-900">
                {product.price.toLocaleString("fr-FR")} €
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  {product.originalPrice.toLocaleString("fr-FR")} €
                </span>
              )}
            </div>
            {product.isSale && (
              <span className="text-xs text-red-500 font-semibold">Vente flash</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
