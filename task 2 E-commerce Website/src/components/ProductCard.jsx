import React, { useState } from 'react';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const ProductCard = ({ product }) => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  // Set default sizes if not provided
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['10 gms'];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  // Determine correct image URL
  const imageUrl = product.image && product.image !== 'no-photo.jpg'
     ? (product.image.startsWith('http') ? product.image : `http://localhost:5000/${product.image}`)
     : 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=60';

  // Calculations for discount
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const savings = hasDiscount ? product.originalPrice - product.price : 0;

  const handleAddToCart = () => {
    // Append selected size to product details to pass to cart
    const productWithDetails = {
      ...product,
      name: `${product.name} (${selectedSize})`
    };
    addToCart(productWithDetails);
    alert(`${product.name} (${selectedSize}) ${t('market.successAdded')}`);
  };

  return (
    <Card 
      className="flex flex-col h-full bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 relative group"
    >
      {/* Product Image Wrapper */}
      <div className="relative pt-[90%] bg-white overflow-hidden p-4">
        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-2.5 left-2.5 bg-orange-500 text-white font-bold text-[10px] px-2 py-0.5 rounded shadow-sm z-10 uppercase">
            {discountPercent}% OFF
          </div>
        )}

        {/* Wishlist Heart Icon */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-2.5 right-2.5 bg-white hover:bg-gray-50 border border-gray-100 p-1.5 rounded-full shadow-sm z-10 transition-colors"
        >
          <Heart className={`h-4.5 w-4.5 transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'}`} />
        </button>

        {/* Image */}
        <img
          src={imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
      
      {/* Product Details */}
      <CardContent className="flex-1 flex flex-col p-4 bg-white border-t border-gray-50">
        
        {/* Rating Pill (e.g. 4.4 * | 803) */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="bg-emerald-700 text-white font-bold text-[11px] px-2 py-0.5 rounded flex items-center gap-1">
            <span>{product.rating?.toFixed(1) || '4.2'}</span>
            <Star className="h-3 w-3 fill-current text-white" />
          </div>
          <span className="text-gray-400 text-xs font-semibold">|</span>
          <span className="text-gray-400 text-xs font-semibold">{product.ratingCount || '10'} ratings</span>
        </div>

        {/* Product Brand */}
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          {product.brand || 'BigHaat'}
        </p>

        {/* Product Name */}
        <h3 className="text-[13px] font-semibold text-gray-800 line-clamp-2 min-h-[38px] leading-tight mb-2 hover:text-emerald-700 transition-colors">
          {product.name}
        </h3>

        {/* Price layout */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-gray-900">₹{product.price}</span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through font-semibold">₹{product.originalPrice}</span>
            )}
          </div>
          {hasDiscount && (
            <p className="text-xs text-emerald-600 font-bold mt-0.5">
              Save ₹{savings}
            </p>
          )}
        </div>

        {/* Size Dropdown selector */}
        <div className="mt-auto space-y-2.5">
          <div className="flex items-center justify-between gap-2 bg-gray-50 border border-gray-200 rounded px-2.5 py-1">
            <span className="text-[11px] text-gray-400 font-semibold uppercase">Size</span>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="bg-transparent text-xs font-bold text-gray-700 focus:outline-none cursor-pointer pr-1"
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          {/* Add to Cart button */}
          <Button 
            onClick={handleAddToCart} 
            variant="primary" 
            className="w-full !py-2.5 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-none"
          >
            <ShoppingCart className="h-4 w-4" />
            Add To Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
