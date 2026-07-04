import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Search, X, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Marketplace = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State for all products fetched from backend
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Local filter states
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [brandSearchText, setBrandSearchText] = useState('');
  const [maxPrice, setMaxPrice] = useState(3500);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('Best Selling');

  // URL Query Parameters
  const activeCategory = searchParams.get('category') || '';
  const activeSearch = searchParams.get('search') || '';

  // Accordion toggle states
  const [openSections, setOpenSections] = useState({
    categories: true,
    brands: true,
    price: true,
    rating: true,
    availability: true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch all products, and filter on frontend for deep interactive features
        const response = await productAPI.getProducts();
        setProducts(response.data);
      } catch (err) {
        console.error("Failed to load products", err);
        setError('Failed to fetch marketplace data');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Sync category changes from URL parameter
  const handleCategorySelect = (categoryName) => {
    const params = new URLSearchParams(searchParams);
    if (categoryName === activeCategory) {
      params.delete('category');
    } else {
      params.set('category', categoryName);
    }
    setSearchParams(params);
  };

  // Toggle brand checkboxes
  const handleBrandSelect = (brandName) => {
    setSelectedBrands(prev => 
      prev.includes(brandName) 
        ? prev.filter(b => b !== brandName) 
        : [...prev, brandName]
    );
  };

  // Clear all filters
  const handleClearAll = () => {
    setSearchParams(new URLSearchParams());
    setSelectedBrands([]);
    setMaxPrice(3500);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('Best Selling');
    setBrandSearchText('');
  };

  // Unique list of brands for the sidebar filter
  const allBrands = ['Tapas', 'FMC', 'Bayer', 'VNR', 'Katyayani Organics'];

  // Filtered brands matching search box in sidebar
  const filteredBrandsList = allBrands.filter(b => 
    b.toLowerCase().includes(brandSearchText.toLowerCase())
  );

  // Core Filtering & Sorting Logic
  const filteredProducts = products
    .filter(product => {
      // 1. Category filter
      if (activeCategory && product.category !== activeCategory) {
        return false;
      }
      
      // 2. Search query filter (matches name, brand, or category)
      if (activeSearch) {
        const query = activeSearch.toLowerCase();
        const matchesName = product.name?.toLowerCase().includes(query);
        const matchesBrand = product.brand?.toLowerCase().includes(query);
        const matchesCategory = product.category?.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCategory) {
          return false;
        }
      }

      // 3. Brand filter (checkboxes)
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      // 4. Price filter
      if (product.price > maxPrice) {
        return false;
      }

      // 5. Rating filter
      if (minRating > 0 && product.rating < minRating) {
        return false;
      }

      // 6. Availability filter
      if (inStockOnly && product.quantity <= 0) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      // Sorting
      if (sortBy === 'Price: Low to High') {
        return a.price - b.price;
      }
      if (sortBy === 'Price: High to Low') {
        return b.price - a.price;
      }
      if (sortBy === 'Rating') {
        return b.rating - a.rating;
      }
      // Best Selling (Default - sorts by rating count / popular)
      return b.ratingCount - a.ratingCount;
    });

  // Category page title formatting
  const getPageTitle = () => {
    if (activeCategory) {
      return `Buy ${activeCategory} Online`;
    }
    if (activeSearch) {
      return `Search Results for "${activeSearch}"`;
    }
    return 'Buy Agricultural Products Online';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Breadcrumbs */}
      <div className="text-xs font-semibold text-gray-400 mb-4 flex items-center gap-1.5">
        <Link to="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <span className="text-gray-600">{activeCategory || 'Marketplace'}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Sidebar Filters - col-span-3 */}
        <aside className="lg:col-span-3 bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-5 sticky top-48">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <h3 className="font-extrabold text-gray-900 text-sm tracking-wider uppercase flex items-center gap-2">
              <Filter className="h-4.5 w-4.5 text-emerald-700" /> Filters
            </h3>
            <button
              onClick={handleClearAll}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Categories Accordion */}
          <div className="border-b border-gray-100 pb-4">
            <button
              onClick={() => toggleSection('categories')}
              className="flex justify-between items-center w-full text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"
            >
              <span>Categories</span>
              {openSections.categories ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {openSections.categories && (
              <div className="space-y-1.5 mt-2 max-h-40 overflow-y-auto pr-1">
                {['Seeds', 'Crop Protection', 'Crop Nutrition', 'Equipments', 'Organic', 'Animal Husbandry'].map(cat => (
                  <label key={cat} className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-gray-600 hover:text-emerald-700 select-none">
                    <input
                      type="checkbox"
                      checked={activeCategory === cat}
                      onChange={() => handleCategorySelect(cat)}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500/20 h-4 w-4 cursor-pointer"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Brands Accordion */}
          <div className="border-b border-gray-100 pb-4">
            <button
              onClick={() => toggleSection('brands')}
              className="flex justify-between items-center w-full text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"
            >
              <span>Brands</span>
              {openSections.brands ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {openSections.brands && (
              <div className="space-y-2 mt-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search Brands"
                    value={brandSearchText}
                    onChange={(e) => setBrandSearchText(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {filteredBrandsList.length > 0 ? (
                    filteredBrandsList.map(brand => (
                      <label key={brand} className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-gray-600 hover:text-emerald-700 select-none">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandSelect(brand)}
                          className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500/20 h-4 w-4 cursor-pointer"
                        />
                        <span>{brand}</span>
                      </label>
                    ))
                  ) : (
                    <span className="text-[11px] text-gray-400 block py-1">No Brands Found</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Price Range Accordion */}
          <div className="border-b border-gray-100 pb-4">
            <button
              onClick={() => toggleSection('price')}
              className="flex justify-between items-center w-full text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"
            >
              <span>Price</span>
              {openSections.price ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {openSections.price && (
              <div className="space-y-3 mt-3 px-1">
                <input
                  type="range"
                  min="0"
                  max="3500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
                />
                <div className="flex justify-between items-center gap-2 text-xs text-gray-500">
                  <span className="border border-gray-200 rounded px-2.5 py-1 bg-gray-50">₹0</span>
                  <span>To</span>
                  <span className="border border-gray-200 rounded px-2.5 py-1 bg-gray-50 font-semibold text-gray-800">₹{maxPrice}</span>
                </div>
              </div>
            )}
          </div>

          {/* Rating Accordion */}
          <div className="border-b border-gray-100 pb-4">
            <button
              onClick={() => toggleSection('rating')}
              className="flex justify-between items-center w-full text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"
            >
              <span>Rating</span>
              {openSections.rating ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {openSections.rating && (
              <div className="space-y-1.5 mt-2">
                {[4, 3, 2].map(stars => (
                  <label key={stars} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-600 hover:text-emerald-700 select-none">
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === stars}
                      onChange={() => setMinRating(stars)}
                      className="text-emerald-600 focus:ring-emerald-500/20 h-4 w-4 cursor-pointer"
                    />
                    <div className="flex items-center gap-0.5 text-orange-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < stars ? 'fill-current' : 'text-gray-200'}`} />
                      ))}
                      <span className="text-[11px] text-gray-400 font-semibold ml-1.5">& Up</span>
                    </div>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-600 hover:text-emerald-700 select-none">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === 0}
                    onChange={() => setMinRating(0)}
                    className="text-emerald-600 focus:ring-emerald-500/20 h-4 w-4 cursor-pointer"
                  />
                  <span>All Ratings</span>
                </label>
              </div>
            )}
          </div>

          {/* Availability Accordion */}
          <div>
            <button
              onClick={() => toggleSection('availability')}
              className="flex justify-between items-center w-full text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"
            >
              <span>Availability</span>
              {openSections.availability ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {openSections.availability && (
              <div className="space-y-1.5 mt-2">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-gray-600 hover:text-emerald-700 select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={() => setInStockOnly(!inStockOnly)}
                    className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500/20 h-4 w-4 cursor-pointer"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            )}
          </div>
        </aside>

        {/* Central Listing Grid - col-span-7 */}
        <main className="lg:col-span-7 space-y-4">
          
          {/* Header Title and Sort box */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-lg font-black text-gray-900 flex items-baseline gap-1.5">
                  {getPageTitle()}
                  <span className="text-xs text-gray-400 font-bold">({filteredProducts.length} items)</span>
                </h1>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 text-xs shrink-0 self-end sm:self-auto">
                <span className="font-semibold text-gray-400">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-200 rounded px-2 py-1.5 bg-gray-50 font-bold text-gray-700 focus:outline-none cursor-pointer"
                >
                  <option value="Best Selling">Best Selling</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Rating">Rating</option>
                </select>
              </div>
            </div>

            {/* Active Filters Chips */}
            {(activeCategory || activeSearch || selectedBrands.length > 0 || maxPrice < 3500 || minRating > 0 || inStockOnly) && (
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 mr-1">Active:</span>
                
                {activeCategory && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Category: {activeCategory}
                    <X onClick={() => handleCategorySelect(activeCategory)} className="h-3 w-3 cursor-pointer hover:text-emerald-950" />
                  </span>
                )}

                {activeSearch && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Search: "{activeSearch}"
                    <X 
                      onClick={() => {
                        const params = new URLSearchParams(searchParams);
                        params.delete('search');
                        setSearchParams(params);
                      }} 
                      className="h-3 w-3 cursor-pointer hover:text-emerald-950" 
                    />
                  </span>
                )}

                {selectedBrands.map(b => (
                  <span key={b} className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Brand: {b}
                    <X onClick={() => handleBrandSelect(b)} className="h-3 w-3 cursor-pointer hover:text-emerald-950" />
                  </span>
                ))}

                {maxPrice < 3500 && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Price: Max ₹{maxPrice}
                    <X onClick={() => setMaxPrice(3500)} className="h-3 w-3 cursor-pointer hover:text-emerald-950" />
                  </span>
                )}

                {minRating > 0 && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Rating: {minRating}★ & Up
                    <X onClick={() => setMinRating(0)} className="h-3 w-3 cursor-pointer hover:text-emerald-950" />
                  </span>
                )}

                {inStockOnly && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Available: In Stock
                    <X onClick={() => setInStockOnly(false)} className="h-3 w-3 cursor-pointer hover:text-emerald-950" />
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 font-medium text-sm">
               {error}
            </div>
          )}

          {/* Product Listing Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm animate-pulse h-[320px] flex flex-col">
                  <div className="bg-gray-100 rounded-lg w-full h-[160px] mb-4"></div>
                  <div className="bg-gray-150 h-5 w-3/4 rounded mb-2"></div>
                  <div className="bg-gray-150 h-4 w-1/2 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredProducts.map(product => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center bg-white border border-gray-200 rounded-xl shadow-sm text-gray-500 font-semibold">
                  No products found matching your filter criteria.
                </div>
              )}
            </div>
          )}
        </main>

        {/* Right Side Advertising Banner - col-span-2 */}
        <aside className="lg:col-span-2 space-y-4 sticky top-48">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-100 border border-amber-200 rounded-xl p-5 shadow-sm text-center flex flex-col items-center justify-between min-h-[350px]">
            <div>
              <span className="bg-amber-600 text-white font-bold text-[9px] px-2 py-0.5 rounded tracking-widest uppercase">Sponsored Ad</span>
              <h4 className="text-base font-extrabold text-orange-800 mt-4 leading-tight">VOKKAL SEEDS</h4>
              <p className="text-[11px] text-orange-900/70 font-semibold mt-2 leading-relaxed">
                Get more brightly coloured flowers with these high yielding hybrid seeds.
              </p>
            </div>
            
            <div className="w-24 h-24 my-4 rounded-full bg-white flex items-center justify-center border border-amber-100 shadow-sm overflow-hidden p-2">
              <Leaf className="h-12 w-12 text-emerald-600 fill-emerald-50" />
            </div>

            <Link
              to="/marketplace?search=Seeds"
              className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold py-2 px-4 rounded w-full transition-colors uppercase tracking-wider block"
            >
              Shop Seeds
            </Link>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-100 border border-emerald-200 rounded-xl p-5 shadow-sm text-center flex flex-col items-center justify-between min-h-[250px]">
            <div>
              <span className="bg-emerald-600 text-white font-bold text-[9px] px-2 py-0.5 rounded tracking-widest uppercase">Special Deal</span>
              <h4 className="text-sm font-extrabold text-emerald-800 mt-4 leading-tight">Tapas Vitalnject</h4>
              <p className="text-[10px] text-emerald-900/70 font-semibold mt-1">
                Boost fruit & flowering yield by 40%
              </p>
            </div>

            <Link
              to="/marketplace?search=Tapas"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded w-full transition-colors uppercase tracking-wider block"
            >
              Buy Now
            </Link>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default Marketplace;
