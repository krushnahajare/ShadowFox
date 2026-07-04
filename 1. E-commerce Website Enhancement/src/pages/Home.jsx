import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck, Award, Zap, ChevronRight } from 'lucide-react';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await productAPI.getProducts();
        setProducts(res.data);
      } catch (err) {
        console.error('Failed to load products for homepage', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

  const handleCropClick = (cropName) => {
    navigate(`/marketplace?search=${encodeURIComponent(cropName)}`);
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/marketplace?category=${encodeURIComponent(categoryName)}`);
  };

  const crops = [
    { name: 'Tomato', image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=150&q=80' },
    { name: 'Green Chilli', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=150&q=80' },
    { name: 'Brinjal', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=150&q=80' },
    { name: 'Beans', image: 'https://images.unsplash.com/photo-1567375699078-c77c8633ac8d?auto=format&fit=crop&w=150&q=80' },
    { name: 'Apple', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=150&q=80' },
    { name: 'Okra', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=150&q=80' },
    { name: 'Bitter gourd', image: 'https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=150&q=80' },
    { name: 'Sugar', image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=150&q=80' }
  ];

  const categories = [
    { name: 'Offers', bg: 'bg-red-500 text-white', icon: '%', isSpecial: true, linkVal: 'Seeds' },
    { name: 'Urban Gardening', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=150&q=80', linkVal: 'Organic' },
    { name: 'Mango Crop Needs', image: 'https://images.unsplash.com/photo-1553134988-56227221b44d?auto=format&fit=crop&w=150&q=80', searchVal: 'Tapas' },
    { name: 'Insecticides', image: 'https://images.unsplash.com/photo-1587334206501-7b7f05115444?auto=format&fit=crop&w=150&q=80', linkVal: 'Crop Protection', searchVal: 'Insecticide' },
    { name: 'Herbicides', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=150&q=80', linkVal: 'Crop Protection', searchVal: 'Herbicide' },
    { name: 'Nutrients', image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=150&q=80', linkVal: 'Crop Nutrition' },
    { name: 'Fungicides', image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=150&q=80', linkVal: 'Crop Protection' },
    { name: 'Vegetable Seeds', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=150&q=80', linkVal: 'Seeds' },
    { name: 'Growth Promoters', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=150&q=80', linkVal: 'Crop Nutrition', searchVal: 'Growth Regulator' },
    { name: 'Farm Machinery', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=150&q=80', linkVal: 'Equipments' },
    { name: 'Flower Seeds', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=150&q=80', linkVal: 'Seeds' },
    { name: 'Animal Husbandry', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80', linkVal: 'Animal Husbandry' }
  ];

  // Best Selling (pick first 5 or filter based on reviews count > 100)
  const bestSelling = products.filter(p => p.ratingCount > 50).slice(0, 5);

  // Today's Offers (has discount)
  const todaysOffers = products.filter(p => p.originalPrice > p.price).slice(0, 5);

  // Smart Farming (Equipments category)
  const smartFarming = products.filter(p => p.category === 'Equipments').slice(0, 5);

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      
      {/* Promo sliders row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-orange-400 to-amber-500 rounded-lg p-5 text-white flex flex-col justify-between shadow-sm min-h-[120px] relative overflow-hidden group cursor-pointer">
            <div>
              <span className="bg-white/20 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded">Mega Discount</span>
              <h3 className="text-2xl font-black mt-2 leading-tight">UP TO 60% OFF</h3>
              <p className="text-[11px] text-orange-50/80 font-medium">On top-quality hybrid crop seeds</p>
            </div>
            <span className="absolute bottom-2 right-2 text-white/10 text-6xl font-black group-hover:scale-110 transition-transform select-none">OFF</span>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-lg p-5 text-white flex flex-col justify-between shadow-sm min-h-[120px] relative overflow-hidden group cursor-pointer">
            <div>
              <span className="bg-white/20 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded">APP ORDER SPECIAL</span>
              <h3 className="text-2xl font-black mt-2 leading-tight">USE APP100</h3>
              <p className="text-[11px] text-purple-105/85 font-medium">Get flat ₹100 Off on your first purchase</p>
            </div>
            <span className="absolute bottom-2 right-2 text-white/10 text-5xl font-black group-hover:scale-110 transition-transform select-none">APP</span>
          </div>

          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg p-5 text-white flex flex-col justify-between shadow-sm min-h-[120px] relative overflow-hidden group cursor-pointer">
            <div>
              <span className="bg-white/20 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded">FREE SHIPPING</span>
              <h3 className="text-2xl font-black mt-2 leading-tight">ABOVE ₹499</h3>
              <p className="text-[11px] text-emerald-50/80 font-medium">Free door delivery across India</p>
            </div>
            <span className="absolute bottom-2 right-2 text-white/10 text-5xl font-black group-hover:scale-110 transition-transform select-none">DELIVERY</span>
          </div>
        </div>
      </section>

      {/* Shop By Crop Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 w-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-1.5">
                Shop By Crop <span className="text-xl">🌾</span>
              </h2>
              <p className="text-xs text-gray-400 font-medium">Get solutions customized for your crops.</p>
            </div>
            <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
            {crops.map((crop) => (
              <div
                key={crop.name}
                onClick={() => handleCropClick(crop.name)}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-emerald-600 shadow-sm transition-all duration-300 relative">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs font-bold text-gray-700 mt-2 text-center group-hover:text-emerald-700 transition-colors">
                  {crop.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Best Selling</h2>
              <p className="text-xs text-gray-400 font-medium">Best prices available today.</p>
            </div>
            <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 animate-pulse rounded-xl h-[320px] p-4 flex flex-col">
                  <div className="bg-gray-200 rounded-lg w-full h-[150px] mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded w-1/2 mb-4"></div>
                  <div className="bg-gray-200 h-8 rounded w-full mt-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {bestSelling.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">Categories</h2>
            <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-4">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => {
                  if (cat.searchVal) {
                    navigate(`/marketplace?search=${encodeURIComponent(cat.searchVal)}`);
                  } else if (cat.linkVal) {
                    handleCategoryClick(cat.linkVal);
                  } else {
                    navigate('/marketplace');
                  }
                }}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-300 relative flex items-center justify-center bg-gray-50">
                  {cat.isSpecial ? (
                    <span className="text-xl font-black text-red-500">%</span>
                  ) : (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <span className="text-[10px] font-bold text-gray-600 mt-2 text-center leading-tight group-hover:text-emerald-700 transition-colors max-w-[80px]">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Offers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-1">
                Today's Offer <Zap className="h-4.5 w-4.5 text-orange-500 fill-current" />
              </h2>
              <p className="text-xs text-gray-400 font-medium">Best prices available today.</p>
            </div>
            <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 animate-pulse rounded-xl h-[320px] p-4 flex flex-col">
                  <div className="bg-gray-200 rounded-lg w-full h-[150px] mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded w-1/2 mb-4"></div>
                  <div className="bg-gray-200 h-8 rounded w-full mt-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {todaysOffers.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Smart Farming Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 w-full mb-12">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Smart Farming</h2>
              <p className="text-xs text-gray-400 font-medium">Modern Tools for Today's Farming</p>
            </div>
            <Link to="/marketplace?category=Equipments" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 animate-pulse rounded-xl h-[320px] p-4 flex flex-col">
                  <div className="bg-gray-200 rounded-lg w-full h-[150px] mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded w-1/2 mb-4"></div>
                  <div className="bg-gray-200 h-8 rounded w-full mt-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {smartFarming.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quality Guarantees footer banner */}
      <section className="bg-white border-t border-gray-200 py-8 mt-auto w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center p-4">
              <Award className="h-10 w-10 text-emerald-600 mb-3" />
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-1">100% Branded Products</h4>
              <p className="text-xs text-gray-400 font-medium">Sourced directly from certified manufacturers</p>
            </div>
            <div className="flex flex-col items-center p-4 border-y md:border-y-0 md:border-x border-gray-100">
              <ShieldCheck className="h-10 w-10 text-emerald-600 mb-3" />
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-1">100% Original Products</h4>
              <p className="text-xs text-gray-400 font-medium">Guaranteed authenticity and high performance</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <Truck className="h-10 w-10 text-emerald-600 mb-3" />
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-1">Free Shipping</h4>
              <p className="text-xs text-gray-400 font-medium">Free shipping on all orders over ₹499</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
