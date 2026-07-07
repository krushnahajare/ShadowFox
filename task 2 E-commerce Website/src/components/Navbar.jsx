import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Leaf, Search, ShoppingCart, User, Globe, Heart, Phone, ChevronDown, Mic } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();
  const [searchVal, setSearchVal] = useState('');
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (searchVal.trim()) {
        navigate(`/marketplace?search=${encodeURIComponent(searchVal.trim())}`);
      } else {
        navigate('/marketplace');
      }
    }
  };

  const handleBrandClick = (brandName) => {
    navigate(`/marketplace?search=${encodeURIComponent(brandName)}`);
    setShowMegaMenu(false);
  };

  const handleCategoryClick = (category) => {
    navigate(`/marketplace?category=${encodeURIComponent(category)}`);
  };

  const megaMenuData = {
    seeds: [
      'SYNGENTA', 'NAMDHARI', 'SEMINIS', 'EAST WEST', 'INDO AMERICAN HYBRID SEEDS',
      'VNR', 'NUNHEMS', 'SARPAN', 'UPL', 'MAHYCO', 'KNOWN-YOU', 'URJA SEEDS',
      'ASHOKA', 'ADVANTA', 'IRIS HYBRID'
    ],
    cropProtection: [
      'BAYER', 'SYNGENTA', 'BASF', 'FMC', 'RALLIS', 'TAPAS', 'DHANUKA',
      'CRYSTAL CROP PROTECTION', 'UPL', 'CORTEVA', 'INDOFIL', 'SUMITOMO',
      'PI INDUSTRIES', 'ADAMA', 'BARRIX'
    ],
    cropNutrition: [
      'MULTIPLEX', 'HIFIELD', 'SEA6 ENERGY', 'HUMATE INDIA', 'MICROBI AGROTECH',
      'GEOLIFE', 'TAPAS', 'OTLA', 'VEDGNA', 'AMRUTH ORGANIC', 'SHAMROCK',
      'ANAND AGRO CARE', 'VANPROZ', 'AGRIPLEX', 'T STANES'
    ],
    implements: [
      'SNAP EXPORT PRIVATE LIMITED', 'NIYO FARMTECH PRIVATE LIMITED', 'TAPAS',
      'MITVA', 'MIPATEX', 'SICKLE INNOVATIONS PVT LTD', 'TATA AGRICO',
      'Modish Tractoraurkisan Pvt Ltd'
    ],
    mostPopular: [
      'SYNGENTA', 'BAYER', 'Excel Industries', 'Janatha Agro Products',
      'NAMDHARI', 'GEOLIFE', 'BASF', 'TAPAS', 'VNR', 'VANPROZ',
      'SARPAN', 'UAL', 'KAN BIOSYS', 'KATYAYANI ORGANICS'
    ]
  };

  return (
    <header className="w-full bg-white z-50 sticky top-0 border-b border-gray-100 shadow-sm">
      {/* Top green info bar */}
      <div className="bg-[#1b4332] text-white text-xs font-semibold py-2 px-4 sm:px-6 lg:px-8 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-6">
          <span className="cursor-pointer hover:underline text-emerald-300">Sell on BigHaat</span>
          <span className="hidden md:inline cursor-pointer hover:underline">Bulk Order Inquiries</span>
          <span className="hidden md:inline cursor-pointer hover:underline">Corporate Site</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Missed Call To Order:</span>
          <span className="bg-orange-500 text-white font-bold px-2 py-0.5 rounded text-[11px] flex items-center gap-1">
            <Phone className="h-3 w-3 fill-current" /> 1800-3000-2434
          </span>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 shrink-0">
            <span className="text-2xl font-black tracking-tight text-emerald-700 flex items-center">
              <Leaf className="h-7 w-7 text-emerald-600 fill-emerald-100 mr-1" />
              Big<span className="text-orange-500">Haat</span>
            </span>
          </Link>

          {/* Search bar */}
          <div className="flex-grow max-w-2xl relative flex items-center">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full pl-4 pr-12 py-2.5 border-2 border-emerald-600 rounded-l-md text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-emerald-700"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600">
                <Mic className="h-4.5 w-4.5" />
              </button>
            </div>
            <button
              onClick={handleSearch}
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-r-md flex items-center justify-center border-2 border-l-0 border-orange-500 hover:border-orange-600 transition-colors shrink-0"
            >
              <Search className="h-5 w-5 font-bold" />
            </button>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Language Selector */}
            <div className="relative flex items-center border border-gray-200 rounded-full px-3 py-1.5 bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors">
              <Globe className="h-4 w-4 text-emerald-600 mr-1.5" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer pr-1"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
              </select>
            </div>

            {/* Track Order link */}
            <span className="hidden lg:inline text-xs font-semibold text-gray-600 hover:text-emerald-700 cursor-pointer">
              Track Order
            </span>

            {/* Wishlist Link */}
            <Link to="/marketplace" className="text-gray-600 hover:text-red-500 transition-colors p-1.5 relative">
              <Heart className="h-5 w-5" />
              <span className="hidden md:inline text-xs font-semibold ml-1">Wishlist</span>
            </Link>

            {/* Login Link */}
            <Link to="/login" className="flex items-center text-gray-600 hover:text-emerald-700 transition-colors p-1.5">
              <User className="h-5 w-5" />
              <span className="hidden md:inline text-xs font-semibold ml-1">Login</span>
            </Link>

            {/* Cart Link */}
            <Link to="/cart" className="flex items-center text-gray-600 hover:text-emerald-700 transition-colors p-1.5 relative">
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden md:inline text-xs font-semibold ml-1">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Categories & Mega Menu bar */}
      <div className="bg-[#f8f9fa] border-t border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-start gap-1 py-1 overflow-x-auto no-scrollbar">
            {/* Brands with Mega Menu trigger */}
            <div
              className="relative"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors rounded-t-md ${
                  showMegaMenu ? 'bg-emerald-600 text-white' : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                Brands <ChevronDown className="h-3 w-3" />
              </button>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 w-[95vw] md:w-[80vw] lg:w-[1000px] bg-white border border-gray-200 shadow-2xl rounded-b-xl z-50 p-6 grid grid-cols-2 md:grid-cols-5 gap-6 max-h-[70vh] overflow-y-auto"
                  >
                    {/* Seeds Column */}
                    <div>
                      <h4 
                        onClick={() => handleCategoryClick('Seeds')}
                        className="text-xs font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-3 cursor-pointer hover:underline"
                      >
                        SEEDS
                      </h4>
                      <ul className="space-y-1.5">
                        {megaMenuData.seeds.map(item => (
                          <li key={item}>
                            <button
                              onClick={() => handleBrandClick(item)}
                              className="text-[11px] font-medium text-gray-500 hover:text-orange-500 transition-colors text-left block w-full"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Crop Protection Column */}
                    <div>
                      <h4 
                        onClick={() => handleCategoryClick('Crop Protection')}
                        className="text-xs font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-3 cursor-pointer hover:underline"
                      >
                        CROP PROTECTION
                      </h4>
                      <ul className="space-y-1.5">
                        {megaMenuData.cropProtection.map(item => (
                          <li key={item}>
                            <button
                              onClick={() => handleBrandClick(item)}
                              className="text-[11px] font-medium text-gray-500 hover:text-orange-500 transition-colors text-left block w-full"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Crop Nutrition Column */}
                    <div>
                      <h4 
                        onClick={() => handleCategoryClick('Crop Nutrition')}
                        className="text-xs font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-3 cursor-pointer hover:underline"
                      >
                        CROP NUTRITION
                      </h4>
                      <ul className="space-y-1.5">
                        {megaMenuData.cropNutrition.map(item => (
                          <li key={item}>
                            <button
                              onClick={() => handleBrandClick(item)}
                              className="text-[11px] font-medium text-gray-500 hover:text-orange-500 transition-colors text-left block w-full"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Implements Column */}
                    <div>
                      <h4 
                        onClick={() => handleCategoryClick('Equipments')}
                        className="text-xs font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-3 cursor-pointer hover:underline"
                      >
                        IMPLEMENTS
                      </h4>
                      <ul className="space-y-1.5">
                        {megaMenuData.implements.map(item => (
                          <li key={item}>
                            <button
                              onClick={() => handleBrandClick(item)}
                              className="text-[11px] font-medium text-gray-500 hover:text-orange-500 transition-colors text-left block w-full"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Most Popular Column */}
                    <div>
                      <h4 className="text-xs font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-3">
                        MOST POPULAR
                      </h4>
                      <ul className="space-y-1.5">
                        {megaMenuData.mostPopular.map(item => (
                          <li key={item}>
                            <button
                              onClick={() => handleBrandClick(item)}
                              className="text-[11px] font-medium text-gray-500 hover:text-orange-500 transition-colors text-left block w-full"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other static category links */}
            {[
              { label: 'Seeds', value: 'Seeds' },
              { label: 'Crop Protection', value: 'Crop Protection' },
              { label: 'Crop Nutrition', value: 'Crop Nutrition' },
              { label: 'Equipments', value: 'Equipments' },
              { label: 'Animal Husbandry', value: 'Animal Husbandry' },
              { label: 'Organic', value: 'Organic' },
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => handleCategoryClick(tab.value)}
                className="px-4 py-2.5 text-xs font-bold tracking-wider text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 uppercase shrink-0"
              >
                {tab.label}
              </button>
            ))}

            <Link
              to="/ai-detection"
              className="px-4 py-2.5 text-xs font-bold tracking-wider text-[#ea580c] hover:bg-orange-50 transition-all duration-200 uppercase shrink-0"
            >
              AI Detection 🦠
            </Link>

            <Link
              to="/dashboard"
              className="px-4 py-2.5 text-xs font-bold tracking-wider text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 uppercase shrink-0"
            >
              Market Insights 📊
            </Link>

            <span className="px-4 py-2.5 text-xs font-bold tracking-wider text-gray-400 cursor-not-allowed uppercase shrink-0">
              Blogs
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
