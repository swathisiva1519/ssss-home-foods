
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  Filter, 
  ChevronDown,
  X,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, Footer } from './SSSSHome';
import { products, categories, Product } from '../constants/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { cn } from '../lib/utils';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || "All Products";
  const initialSearch = searchParams.get('search') || "";
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const { toggleWishlist, isInWishlist } = useWishlist();

  // Sync state with URL params if they change externally (e.g. from Navbar)
  useEffect(() => {
    const query = searchParams.get('search');
    if (query !== null) {
      setSearchQuery(query);
    }
    const cat = searchParams.get('category');
    if (cat !== null) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0; // Default to featured
    });
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  return (
    <div className="bg-[#FAF3E0] min-h-screen font-sans">
      <Navbar />
      
      {/* Page Header */}
      <div className="pt-32 pb-12 bg-[#331004] text-center relative overflow-hidden">
        <h1 className="text-5xl lg:text-7xl font-black text-[#FFC300] uppercase tracking-tighter relative z-10">
          Our Shop
        </h1>
        <p className="text-white/60 font-bold uppercase tracking-[0.3em] text-xs mt-4 relative z-10">
          Authentic Homemade Flavors
        </p>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFC300]/10 rounded-full blur-3xl -ml-32 -mb-32" />
      </div>

      <main className="max-w-[1600px] mx-auto px-4 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-10">
            {/* Search */}
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#432818] border-b-2 border-[#432818]/10 pb-2">Search</h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Find your favorite..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-2 border-[#331004]/10 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-[#FFC300] transition-colors font-bold"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#331004]/30" />
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#432818] border-b-2 border-[#432818]/10 pb-2">Categories</h3>
              <div className="flex flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "text-left px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex justify-between items-center group",
                      selectedCategory === cat 
                        ? "bg-[#331004] text-white shadow-lg translate-x-2" 
                        : "bg-white text-[#432818] hover:bg-[#331004]/5"
                    )}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <ChevronDown className="w-4 h-4 -rotate-90" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-[#432818] border-b-2 border-[#432818]/10 pb-2">Price Range</h3>
              <div className="space-y-6 px-2">
                <div className="flex justify-between text-xs font-black text-[#432818]/60 uppercase tracking-widest">
                  <span>₹0</span>
                  <span>₹2000</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-[#331004]/10 rounded-lg appearance-none cursor-pointer accent-[#331004]"
                />
                <div className="bg-[#331004]/5 p-4 rounded-2xl text-center">
                  <span className="text-xs font-bold text-[#432818]/50 uppercase tracking-widest block mb-1">Up to</span>
                  <span className="text-xl font-black text-[#331004]">₹{priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Quality Promise Card */}
            <div className="bg-[#FFC300] p-8 rounded-[2.5rem] shadow-xl text-[#331004] relative overflow-hidden group">
               <div className="relative z-10">
                 <h4 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-none">Traditional <br/> Quality</h4>
                 <p className="text-sm font-bold opacity-80 leading-relaxed mb-6">Every single pack is made with love using age-old recipes without any chemicals.</p>
                 <Link to="/contact" className="text-xs font-black uppercase tracking-widest border-b-2 border-[#331004] pb-1 hover:opacity-70 transition-opacity">Contact Us</Link>
               </div>
               <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
            </div>
          </aside>

          {/* Product Feed */}
          <div className="flex-1">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 bg-white p-4 lg:p-6 rounded-[2.5rem] shadow-sm border border-[#331004]/5">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 bg-[#331004] text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest"
                >
                  <Filter className="w-4 h-4" /> Filters
                </button>
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] font-black text-[#432818]/40 uppercase tracking-[0.2em]">
                    Showing {filteredProducts.length} results
                  </p>
                  {searchQuery && (
                    <p className="text-xs font-black text-[#331004] uppercase italic">
                      for "{searchQuery}"
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs font-black text-[#432818]/40 uppercase tracking-widest">Sort by:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#331004]/5 border-none rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-widest focus:ring-0 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Results Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} isInWishlist={isInWishlist(p.id)} toggleWishlist={toggleWishlist} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center space-y-6">
                <div className="w-32 h-32 bg-[#331004]/5 rounded-full flex items-center justify-center mx-auto">
                    <Search className="w-12 h-12 text-[#331004]/20" />
                </div>
                <h3 className="text-3xl font-black text-[#331004] uppercase">No results found</h3>
                <p className="text-[#432818]/60 font-bold max-w-sm mx-auto">We couldn't find any products matching your current filters. Try adjusting them!</p>
                <button 
                  onClick={() => {
                    setSelectedCategory("All Products");
                    setPriceRange([0, 2000]);
                    setSearchQuery("");
                  }}
                  className="bg-[#FFC300] text-[#331004] px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* Mobile Filters Overlay */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-[#331004]/80 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[320px] bg-[#FAF3E0] z-[101] shadow-2xl p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-black text-[#331004] uppercase tracking-tighter">Filters</h2>
                <button onClick={() => setShowMobileFilters(false)} className="bg-[#331004] text-white p-2 rounded-xl">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-12 pb-20">
                {/* Mobile Search */}
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#432818] opacity-40">Search Products</h3>
                  <input 
                    type="text" 
                    placeholder="Type name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border-2 border-[#331004]/10 rounded-2xl px-5 py-3 text-sm font-bold"
                  />
                </div>

                {/* Mobile Categories */}
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#432818] opacity-40">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest border-2 transition-all",
                          selectedCategory === cat 
                            ? "bg-[#331004] border-[#331004] text-white shadow-lg" 
                            : "bg-white border-[#331004]/10 text-[#432818]"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Price */}
                <div className="space-y-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-[#432818] opacity-40">Price (Max: ₹{priceRange[1]})</h3>
                  <input 
                    type="range" 
                    min="0" 
                    max="2000" 
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-[#331004]/10 rounded-lg appearance-none cursor-pointer accent-[#331004]"
                  />
                </div>

                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full bg-[#331004] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl mt-8"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  isInWishlist: boolean;
  toggleWishlist: (p: any) => void;
}

function ProductCard({ product, isInWishlist, toggleWishlist }: ProductCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col group"
    >
      <div className="relative aspect-square overflow-hidden rounded-[3rem] shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#331004]/5 bg-white">
        <Link to={`/product/${product.id}`} className="block h-full">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
        </Link>
        
        <div className="absolute top-6 left-6">
          <span className="bg-[#FFC300] text-[#331004] px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">
            {product.category}
          </span>
        </div>

        <button 
          onClick={() => toggleWishlist(product)}
          className="absolute top-6 right-6 w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-[#331004] shadow-xl transform transition-all hover:scale-110 active:scale-95"
        >
          <Heart className={cn("w-5 h-5 transition-colors", isInWishlist ? "fill-red-500 text-red-500" : "text-[#331004]/30")} />
        </button>
        
        <Link 
          to={`/product/${product.id}`}
          className="absolute inset-x-6 bottom-6 translate-y-20 group-hover:translate-y-0 transition-transform duration-500 z-10"
        >
           <div className="bg-[#331004] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl flex items-center justify-center gap-2">
             <SlidersHorizontal className="w-3 h-3" /> Select Options
           </div>
        </Link>
      </div>

      <div className="mt-6 space-y-1">
        <div className="flex justify-between items-start gap-4">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl lg:text-2xl font-black text-[#432818] leading-none hover:text-[#331004] transition-colors">{product.name}</h3>
          </Link>
        </div>
        <p className="text-xl font-black text-[#331004]/60">₹{product.price}.00</p>
      </div>
    </motion.div>
  );
}
