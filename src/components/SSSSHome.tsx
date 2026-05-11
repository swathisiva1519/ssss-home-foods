import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  Truck, 
  Leaf, 
  Award,
  ChevronRight,
  Plus,
  ShoppingBasket,
  Instagram,
  Facebook,
  MapPin,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const categories = [
  { name: "Shop All", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=2670&auto=format&fit=crop" },
  { name: "Veg Pickles", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=2670&auto=format&fit=crop" },
  { name: "Non-Veg Pickle's", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop" },
  { name: "Sweet's", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop" },
  { name: "Hot's", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop" },
  { name: "Healthy Snacks", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop" },
  { name: "Powder's", image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=2672&auto=format&fit=crop" },
  { name: "Spice's", image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=2672&auto=format&fit=crop" }
];

const featuredProducts = [
  { id: 1, name: "Tomato Pickle", price: 199, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=2672&auto=format&fit=crop", category: "Veg Pickles" },
  { id: 2, name: "Healthy bite (Dry fruits & Nuts chikki)", price: 340, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop", category: "Healthy Snacks" },
  { id: 3, name: "Boneless Chicken Pickle", price: 375, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop", category: "Non-Veg Pickle's" },
  { id: 4, name: "Prawn's Pickle", price: 500, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop", category: "Non-Veg Pickle's" },
  { id: 5, name: "Beetroot Janthikalu", price: 160, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop", category: "Hot's" },
  { id: 6, name: "Gavvalu (Sweet Shells)", price: 180, image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop", category: "Sweet's" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, cartTotal } = useCart();
  const { wishlistCount } = useWishlist();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#331004] text-white shadow-xl">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="shrink-0 relative z-20">
              <div className="w-24 h-24 bg-[#FFC300] rounded-full border-4 border-white flex flex-col items-center justify-center text-[#331004] overflow-hidden p-1 shadow-lg transform -translate-y-4 transition-transform hover:-translate-y-2">
                <img src="https://t4.ftcdn.net/jpg/08/02/68/11/240_F_802681108_uQ49Tp7PINwJW0JA7QtVB2tbKfNizhUu.jpg" alt="SSSS Logo" className="w-12 h-12 rounded-full object-cover mb-0.5" />
                <span className="text-[10px] font-black leading-tight text-center uppercase tracking-tighter">SSSS<br/><span className="text-[8px] opacity-70">Home Foods</span></span>
              </div>
          </Link>

          {/* Navigation Items (Desktop) */}
          <div className="hidden lg:flex items-center gap-5 text-[11px] font-black uppercase tracking-[0.05em]">
            <Link to="/" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Home</Link>
            <Link to="/shop" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Shop All</Link>
            <Link to="/shop?category=Veg Pickles" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Veg Pickles</Link>
            <Link to="/shop?category=Non-Veg Pickle's" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Non-Veg Pickle's</Link>
            <Link to="/shop?category=Sweet's" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Sweet's</Link>
            <Link to="/shop?category=Hot's" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Hot's</Link>
            <Link to="/shop?category=Spice's" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Spice's</Link>
            <Link to="/shop?category=Powder's" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">Powder's</Link>
            <a href="/#about" className="hover:text-[#FFC300] transition-colors whitespace-nowrap">About Us</a>
          </div>

          <div className="flex items-center gap-5 text-white/90">
            <div className="hidden md:flex items-center gap-4">
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.form 
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 240, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      onSubmit={handleSearch}
                      className="absolute right-0 flex items-center bg-white rounded-full overflow-hidden shadow-lg h-10 border-2 border-[#FFC300]"
                    >
                      <input 
                        autoFocus
                        type="search"
                        placeholder="Search products..."
                        className="w-full h-full px-4 text-[#331004] text-xs font-bold outline-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <button type="submit" className="px-3 text-[#331004] hover:text-[#FFC300] transition-colors">
                        <Search className="w-4 h-4" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={cn("hover:text-[#FFC300] transition-colors p-2 z-10", isSearchOpen && "text-[#331004] hover:text-[#FFC300]/80")}
                >
                  {isSearchOpen ? <X className="w-5 h-5 bg-white rounded-full p-0.5 shadow-sm" /> : <Search className="w-5 h-5" />}
                </button>
              </div>
              
              <Link to="/wishlist" className="hover:text-[#FFC300] transition-colors relative">
                <Heart className={cn("w-5 h-5", wishlistCount > 0 && "fill-[#FFC300] text-[#FFC300]")} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#FFC300] text-[#331004] text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">{wishlistCount}</span>
              </Link>
              <Link to="/cart" className="flex items-center gap-2 hover:text-[#FFC300] transition-colors text-xs font-bold bg-white/5 px-2 py-2 rounded-full border border-white/10 shrink-0">
                <div className="relative">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[#FFC300] text-[#331004] text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">{cartCount}</span>
                </div>
                <span className="whitespace-nowrap">₹{cartTotal.toFixed(2)}</span>
              </Link>
              <Link to="/track" className="bg-white text-[#331004] px-5 py-2 rounded-full text-[10px] font-black hover:bg-[#FFC300] transition-all uppercase tracking-[0.1em] shadow-sm shrink-0">
                TRACK
              </Link>
            </div>
            
            <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-[#331004] border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-5 text-sm font-bold uppercase tracking-widest text-center">
              <form onSubmit={handleSearch} className="relative mb-4">
                <input 
                  type="search"
                  placeholder="Search treats..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-white text-xs outline-none focus:border-[#FFC300]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Search className="w-4 h-4 text-white/50" />
                </button>
              </form>
              <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/shop" onClick={() => setIsOpen(false)}>Shop All</Link>
              <Link to="/shop?category=Veg Pickles" onClick={() => setIsOpen(false)}>Veg Pickles</Link>
              <Link to="/shop?category=Non-Veg Pickle's" onClick={() => setIsOpen(false)}>Non-Veg Pickle's</Link>
              <Link to="/shop?category=Sweet's" onClick={() => setIsOpen(false)}>Sweet's</Link>
              <Link to="/shop?category=Hot's" onClick={() => setIsOpen(false)}>Hot's</Link>
              <Link to="/shop?category=Spice's" onClick={() => setIsOpen(false)}>Spice's</Link>
              <Link to="/shop?category=Powder's" onClick={() => setIsOpen(false)}>Powder's</Link>
              <a href="/#about" onClick={() => setIsOpen(false)}>About Us</a>
              <div className="flex justify-center gap-8 pt-6 border-t border-white/10 items-center">
                <Link to="/wishlist" onClick={() => setIsOpen(false)} className="relative">
                  <Heart className={cn("w-6 h-6", wishlistCount > 0 && "fill-accent-yellow text-accent-yellow")} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-accent-yellow text-dark-header text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <CircleShoppingIcon count={cartCount} />
                <Link to="/track" className="text-accent-yellow" onClick={() => setIsOpen(false)}>TRACK</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function CircleShoppingIcon({ count }: { count: number }) {
  return (
    <div className="relative">
      <ShoppingBag className="w-6 h-6" />
      <span className="absolute -top-1 -right-1 bg-accent-yellow text-dark-header text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{count}</span>
    </div>
  );
}

export function Hero() {
  return (
    <div className="flex flex-col">
      <section className="pt-24 min-h-[600px] lg:min-h-[750px] relative overflow-hidden bg-[#F9F0E6]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590424768414-049889416568?q=80&w=2574&auto=format&fit=crop" 
            alt="SSSS Banner" 
            className="w-full h-full object-cover object-left opacity-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F9F0E6]/10 to-[#F9F0E6]/80 z-10" />
        </div>
        
        <div className="max-w-[1600px] mx-auto px-8 lg:px-20 relative z-20 min-h-[600px] lg:min-h-[850px] flex flex-col justify-center items-center">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="w-full"
          >
              <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 w-full">
                {/* Image Section (On the Left) */}
                <motion.div 
                   initial={{ opacity: 0, scale: 0.8, x: -50 }}
                   animate={{ opacity: 1, scale: 1, x: 0 }}
                   transition={{ duration: 0.8, delay: 0.2 }}
                   className="w-72 h-72 md:w-[450px] md:h-[450px] lg:w-[650px] lg:h-[650px] rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl relative md:-rotate-3 hover:rotate-0 transition-transform duration-500 bg-white shrink-0"
                >
                  <img 
                    src="https://t3.ftcdn.net/jpg/11/21/21/66/240_F_1121216670_iM1VOiux6pbGwTFddSx1mmEaXa5DDqwy.jpg" 
                    alt="Traditional Telugu Girl" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#331004]/20 to-transparent" />
                </motion.div>

                {/* Text Section (On the Right) */}
                <div className="text-center md:text-right flex-1">
                  <h1 className="text-5xl lg:text-[110px] font-black text-[#432818] leading-[0.85] tracking-tight mb-8 drop-shadow-sm uppercase">
                    ONE STOP<br/>
                    FOR ALL YOUR<br/>
                    <span className="text-primary-orange italic font-serif lowercase tracking-normal drop-shadow-md">Cravings</span>
                  </h1>
                  
                  <div className="flex flex-col items-center lg:items-end gap-10">
                    <h2 className="text-5xl lg:text-8xl font-black text-[#432818] leading-none drop-shadow-sm uppercase">
                        EVERY PACK
                    </h2>
                    <div className="flex flex-col items-center lg:items-end gap-4">
                        <span className="text-xl lg:text-3xl bg-primary-orange text-white px-10 py-3 rounded-full font-sans uppercase tracking-[0.4em] font-black shadow-lg">100% Homemade</span>
                        <span className="text-lg lg:text-xl font-sans uppercase tracking-[0.25em] font-bold text-dark-header opacity-70">Traditional Recipes, Pure Love</span>
                    </div>
                    <Link to="/shop" className="bg-[#432818] text-white px-16 py-7 rounded-3xl text-2xl font-black hover:bg-primary-orange transition-all shadow-2xl hover:scale-105 active:scale-95 uppercase tracking-widest leading-none mt-4">
                      SHOP NOW
                    </Link>
                  </div>
                </div>
              </div>
          </motion.div>
        </div>

        {/* Floating Sidebar */}
        <div className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col z-[60] shadow-2xl">
          <a href="#" className="bg-[#3B5998] p-4 text-white hover:pl-8 transition-all duration-300"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="bg-black p-4 text-white hover:pl-8 transition-all duration-300 font-bold text-lg">𝕏</a>
          <a href="#" className="bg-[#E4405F] p-4 text-white hover:pl-8 transition-all duration-300"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="bg-[#FF0000] p-4 text-white hover:pl-8 transition-all duration-300 font-bold text-lg">▶</a>
        </div>

        <a href="https://wa.me/917569303467" target="_blank" rel="noreferrer" className="fixed bottom-10 right-10 z-[60] group">
          <div className="bg-[#25D366] w-20 h-20 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500 border-4 border-white">
              <svg viewBox="0 0 24 24" className="w-12 h-12 fill-white">
                <path d="M12.031 6.172c-2.32 0-4.518.892-6.193 2.512-3.52 3.401-3.52 8.937 0 12.338l.182.175-.417 1.543c-.066.242.02.502.215.658.114.09.25.137.387.137.078 0 .157-.015.234-.044l1.62-.6c.145.105.295.205.448.299 1.094.673 2.344 1.028 3.612 1.028 3.737 0 6.777-2.955 6.777-6.586-.001-3.63-3.041-6.585-6.778-6.585zM17.447 16.591l-.117-.061c-.046-.024-.265-.138-.567-.295-.302-.157-.59-.307-.768-.401l-.226-.118c-.063-.03-.131-.03-.189.01l-.274.201-.482.355c-.244.18-.458.337-.506.32-.047-.017-.116-.048-.202-.087-.49-.221-.908-.507-1.246-.851-.318-.323-.559-.68-.718-1.066-.011-.027-.01-.055.002-.078l.067-.123c.312-.572.584-1.07.625-1.157.042-.087.054-.15.034-.188-.02-.038-.1-.186-.225-.429-.271-.527-.271-.527-.298-.58-.041-.079-.115-.125-.205-.125s-.164.046-.205.125l-.105.215c-.267.546-.35 1.127-.247 1.728.163.953.648 1.84 1.405 2.57.545.526 1.187.942 1.906 1.25.753.324 1.53.488 2.311.488h.273c.125 0 .23-.099.255-.224 0 0 .108-.564.126-.653.056-.279.1-.497.1-.497.014-.07-.014-.141-.075-.181zM12.031 5c4.402 0 7.989 3.486 7.989 7.771s-3.587 7.771-7.989 7.771c-1.42 0-2.748-.363-3.903-1l-2.008.746c-.5.186-.968-.31-.77-1.037l.487-1.801C4.782 16.33 4 14.629 4 12.771 4 8.486 7.587 5 12.031 5z"/>
              </svg>
          </div>
        </a>
      </section>

      {/* Category Circles Section */}
      <section className="bg-[#E9D7C5]/40 py-16 px-4 overflow-x-auto custom-scrollbar">
        <div className="max-w-[1600px] mx-auto text-center">
          <h2 className="text-5xl font-black text-[#432818] mb-12 uppercase drop-shadow-sm">Our Categories</h2>
          <div className="flex justify-start lg:justify-center items-start gap-12 min-w-max px-8">
            {categories.map((cat, i) => (
              <a key={i} href="#shop" className="group flex flex-col items-center gap-4 transition-transform hover:-translate-y-2">
                <div className="w-32 h-32 lg:w-44 lg:h-44 rounded-full overflow-hidden border-8 border-white shadow-xl transition-transform group-hover:scale-105 duration-500 ring-4 ring-[#432818]/10">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                </div>
                <span className="text-xl font-black text-[#432818] tracking-tight uppercase group-hover:text-primary-orange transition-colors">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker Banner */}
      <div className="bg-[#331004] py-6 overflow-hidden select-none border-y border-white/10">
        <div className="flex gap-20 animate-ticker whitespace-nowrap px-10">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="flex gap-20 items-center">
              <div className="flex items-center gap-3">
                <span className="text-xl">😋</span>
                <span className="text-white text-lg font-black uppercase tracking-[0.2em] italic">No palm oil</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">😋</span>
                <span className="text-white text-lg font-black uppercase tracking-[0.2em] italic">No preservatives</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">😋</span>
                <span className="text-white text-lg font-black uppercase tracking-[0.2em] italic">No added colors</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BestSellers() {
  const [currentPage, setCurrentPage] = React.useState(1);
  const ITEMS_PER_PAGE = 4;
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const totalPages = Math.ceil(featuredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = featuredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section id="shop" className="py-24 bg-[#E9D7C5]/30">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black text-[#432818] uppercase drop-shadow-sm mb-4 tracking-tight">Our Best Sellers</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {paginatedProducts.map((p) => (
            <div key={p.id} className="flex flex-col group relative">
              <Link to={`/product/${p.id}`} className="block">
                <div className="relative aspect-square overflow-hidden rounded-3xl group-hover:shadow-2xl transition-all duration-500 border border-border bg-white">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className={cn(
                      "px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest text-white shadow-lg",
                      p.id % 3 === 0 ? "bg-[#25D366]" : "bg-primary-orange"
                    )}>
                      {p.id % 3 === 0 ? "VEG" : "NEW"}
                    </span>
                  </div>
                </div>
              </Link>
              
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(p);
                }}
                className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-orange shadow-xl transform transition-transform hover:scale-110 active:scale-95"
              >
                <Heart className={cn("w-6 h-6 transition-colors", isInWishlist(p.id) ? "fill-primary-orange" : "text-[#432818]/30")} />
              </button>

              <div className="space-y-2 mt-6">
                <Link to={`/product/${p.id}`}>
                  <h3 className="text-2xl font-black text-[#432818] leading-tight group-hover:text-primary-orange transition-colors">{p.name}</h3>
                </Link>
                <p className="text-muted-text font-bold text-sm uppercase tracking-widest">{p.category}, Shop All</p>
                <p className="text-2xl font-black text-[#432818]">₹{p.price}.00 – ₹1,999.00</p>
                <div className="pt-4">
                  <Link to={`/product/${p.id}`} className="block w-full bg-[#331004] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-primary-orange transition-all shadow-md group-hover:shadow-xl text-center">
                    Select Options
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner Inside Shop */}
        <div className="mt-24 border-t border-b border-[#331004]/10 py-6 overflow-hidden bg-white/20">
          <div className="flex gap-20 animate-ticker whitespace-nowrap">
            {[1,2,3].map(i => (
              <div key={i} className="flex gap-20 items-center">
                <div className="flex items-center gap-3">
                  <Truck className="w-6 h-6 text-[#331004]" />
                  <span className="text-[#331004] text-sm font-black uppercase tracking-widest">Worldwide Shipping Available Click here to order internationally or WhatsApp us.</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-6 h-6 text-[#331004]" />
                  <span className="text-[#331004] text-sm font-black uppercase tracking-widest">Worldwide Shipping Available Click here to order internationally or WhatsApp us.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShopGrid() {
  return (
    <section id="shop" className="py-24 bg-[#E9D7C5]/30">
      <div className="max-w-[1600px] mx-auto px-8">
        <h2 className="text-6xl font-black text-[#432818] mb-16 uppercase text-center tracking-tight">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <Link key={i} to="/shop" className="relative group overflow-hidden rounded-3xl h-80 shadow-lg border border-white">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <span className="bg-white px-8 py-3 rounded-xl text-lg font-black text-[#432818] uppercase tracking-widest shadow-xl transform transition-transform group-hover:scale-110">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const screenshots = [
    "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=2670&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=2672&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop"
  ];
  
  return (
    <section className="py-24 bg-[#E9D7C5]/20">
      <div className="max-w-[1600px] mx-auto px-4 overflow-hidden relative">
        <div className="flex gap-8 overflow-x-auto custom-scrollbar pb-10 px-8">
           {screenshots.map((s, i) => (
             <div key={i} className="min-w-[350px] aspect-[1/2] rounded-3xl overflow-hidden border-8 border-white shadow-2xl rotate-2 hover:rotate-0 transition-transform cursor-pointer">
                <img src={s} alt="WhatsApp Testimonial" className="w-full h-full object-cover" />
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

export function FounderSection() {
  return (
    <section id="about" className="py-24 bg-[#331004] relative overflow-hidden">
      {/* Background Vintage Textures */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
         <img 
            src="https://images.unsplash.com/photo-1614850715649-1d0106293bd1?q=80&w=2670&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale" 
            alt="texture" 
          />
      </div>

      <div className="max-w-[1600px] mx-auto px-8 lg:px-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="relative group">
           <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border-8 border-[#FFC300] shadow-2xl relative z-10 bg-[#432818] sepia-[0.1]">
              <img 
                src="https://t4.ftcdn.net/jpg/09/33/86/75/360_F_933867551_7AoH45VGS1zkB1wCtIROSNBHRXEDpPWM.jpg" 
                alt="Founder" 
                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#331004]/40 to-transparent" />
           </div>
           <div className="absolute -bottom-10 -right-10 w-64 h-64 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl z-20 hidden lg:block transform hover:scale-110 transition-transform duration-500 bg-[#432818] sepia-[0.05]">
              <img 
                src="https://t3.ftcdn.net/jpg/11/21/21/66/240_F_1121216670_iM1VOiux6pbGwTFddSx1mmEaXa5DDqwy.jpg" 
                alt="Traditional Indian Portrait" 
                className="w-full h-full object-cover" 
              />
           </div>
           <div className="absolute -inset-4 bg-[#FFC300]/20 rounded-[5rem] blur-3xl -z-10 group-hover:bg-[#FFC300]/40 transition-colors" />
        </div>
        
        <div className="text-white space-y-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl font-black font-serif italic tracking-tight drop-shadow-md"
          >
            About The Founder..
          </motion.h2>
          <div className="space-y-6 text-xl lg:text-2xl font-medium leading-relaxed opacity-90 text-justify font-serif">
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
            >Namaste! I'm Swathi, a proud founder of SSSS Home Foods. Starting this was a very personal journey for me.</motion.p>
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
            >After getting married, my life became a busy mix of working, managing the house, and taking care of my family. Finding time to eat a proper meal was hard. During those hectic days, I often thought about the delicious dishes my mother used to make.</motion.p>
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
            >One day, I thought—why not share my mom's wonderful recipes with everyone? This way, others can also enjoy tasty, homemade meals. I decided to put all my energy into creating SSSS Home Foods.</motion.p>
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
            >In a short time, SSSS Home Foods became very successful. This encouraged me to focus completely on this venture. Now, I am happy to send love through healthy and tasty food to everyone.</motion.p>
          </div>
          <div className="pt-8 flex gap-8 items-center border-t border-white/10">
            <div>
              <p className="text-4xl font-black text-[#FFC300]">50K+</p>
              <p className="text-xs font-black uppercase tracking-widest opacity-60">Happy Familes</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#FFC300]">100%</p>
              <p className="text-xs font-black uppercase tracking-widest opacity-60">Handmade</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 py-4 bg-black text-white text-center font-black uppercase tracking-[0.5em] text-sm relative z-10">
        No cancellation. No return. No refund.
      </div>
    </section>
  );
}

export function WhyUs() {
  const features = [
    { icon: Leaf, title: "Chemical Free", desc: "No artificial preservatives or colors. Pure, natural ingredients only." },
    { icon: Award, title: "Authentic Taste", desc: "Recipes passed down through generations for that real home-made flavor." },
    { icon: Truck, title: "Fast Delivery", desc: "Freshly packed and delivered quickly to maintain the crunch and taste." },
  ];

  return (
    <section className="py-20 bg-accent-yellow/5 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-border mb-6">
              <f.icon className="w-8 h-8 text-primary-orange" />
            </div>
            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
            <p className="text-muted-text text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#331004] text-white pt-24 pb-12 overflow-hidden relative border-t border-white/5 font-sans">
      <div className="max-w-[1600px] mx-auto px-8 relative z-10">
        
        {/* Logo Section - Top Centered */}
        <div className="flex flex-col items-center mb-16">
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Scalloped circle pattern */}
              <div className="absolute inset-0 bg-[#FFC300] rounded-full border-4 border-dashed border-white/20 animate-[spin_20s_linear_infinite]" />
              <div className="w-48 h-48 bg-[#FFC300] rounded-full border-4 border-white flex flex-col items-center justify-center text-[#331004] overflow-hidden p-4 shadow-2xl relative z-10">
                 <img src="https://t4.ftcdn.net/jpg/08/02/68/11/240_F_802681108_uQ49Tp7PINwJW0JA7QtVB2tbKfNizhUu.jpg" alt="SSSS Logo" className="w-20 h-20 rounded-full object-cover mb-2 border-2 border-white shadow-lg" />
                 <div className="text-center">
                   <h3 className="text-2xl font-black leading-none uppercase tracking-tighter mb-1">SSSS</h3>
                   <p className="text-[10px] font-bold italic font-serif leading-none opacity-80 lowercase">home foods</p>
                 </div>
              </div>
            </div>
        </div>

        {/* 3 Columns for Details, Menu, and Policies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Company Details */}
          <div className="space-y-4">
             <h4 className="text-sm font-black uppercase tracking-[0.35em] text-[#FFC300] mb-8 relative inline-block">
               Company Details
               <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#FFC300] rounded-full" />
             </h4>
             <div className="space-y-6 text-sm font-bold tracking-tight">
                <div className="flex flex-col gap-1 group cursor-default">
                  <span className="opacity-40 text-[9px] uppercase tracking-[0.25em] font-black group-hover:opacity-70 transition-opacity">Trade name:</span>
                  <span className="text-sm font-black tracking-tight">SSSS Home Foods</span>
                </div>
                <div className="flex flex-col gap-1 group cursor-default">
                  <span className="opacity-40 text-[9px] uppercase tracking-[0.25em] font-black group-hover:opacity-70 transition-opacity">Phone number:</span>
                  <span className="text-base font-black">+91 9999999999</span>
                </div>
                <div className="flex flex-col gap-1 group cursor-default">
                  <span className="opacity-40 text-[9px] uppercase tracking-[0.25em] font-black group-hover:opacity-70 transition-opacity">Email:</span>
                  <span className="text-base font-serif italic opacity-90 hover:opacity-100 transition-opacity">sssshomefoods@gmail.com</span>
                </div>
                <div className="flex flex-col gap-1 group cursor-default">
                  <span className="opacity-40 text-[9px] uppercase tracking-[0.25em] font-black group-hover:opacity-70 transition-opacity">Physical address:</span>
                  <span className="text-sm uppercase leading-tight font-black tracking-tight">Gunur, 500000, AP, India.</span>
                </div>
                <div className="flex flex-col gap-1 group cursor-default">
                  <span className="opacity-40 text-[9px] uppercase tracking-[0.25em] font-black group-hover:opacity-70 transition-opacity">FSSAI:</span>
                  <span className="text-lg font-black text-[#FFC300] tracking-[0.2em] drop-shadow-sm">10124999000439</span>
                </div>
             </div>
          </div>

          {/* Menu Section */}
          <div className="space-y-4">
             <h4 className="text-sm font-black uppercase tracking-[0.35em] text-[#FFC300] mb-8 relative inline-block">
               Menu
               <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#FFC300] rounded-full" />
             </h4>
             <ul className="space-y-3 text-sm font-black tracking-[0.15em] uppercase">
                <li><Link to="/" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Home</Link></li>
                <li><Link to="/shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Shop All</Link></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Veg Pickles</a></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Non-Veg Pickle's</a></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Sweet's</a></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Hot's</a></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Spice's</a></li>
                <li><a href="/#shop" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">Powder's</a></li>
                <li><a href="/#about" className="hover:text-[#FFC300] transition-all hover:translate-x-1 inline-block">About us</a></li>
             </ul>
          </div>

          {/* Policies Section */}
          <div className="space-y-4">
             <div className="flex justify-between items-center mb-8">
               <h4 className="text-sm font-black uppercase tracking-[0.35em] text-[#FFC300] relative inline-block">
                 Legal Policy's
                 <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#FFC300] rounded-full" />
               </h4>
               <div className="flex gap-4">
                  <a href="#" className="hover:text-[#FFC300] transition-all hover:scale-110 opacity-70 hover:opacity-100">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                  </a>
                  <a href="#" className="hover:text-[#FFC300] transition-all hover:scale-110 opacity-70 hover:opacity-100">
                    <Instagram className="w-6 h-6" />
                  </a>
               </div>
             </div>
             <ul className="space-y-4 text-sm font-bold tracking-wide">
                <li><Link to="/privacy-policy" className="hover:text-[#FFC300] hover:opacity-100 transition-all opacity-70">Privacy Policy</Link></li>
                <li><Link to="/refund-policy" className="hover:text-[#FFC300] hover:opacity-100 transition-all opacity-70">Refund and Returns Policy</Link></li>
                <li><Link to="/shipping-policy" className="hover:text-[#FFC300] hover:opacity-100 transition-all opacity-70">Shipping Policy</Link></li>
                <li><Link to="/terms-conditions" className="hover:text-[#FFC300] hover:opacity-100 transition-all opacity-70">Terms and conditions</Link></li>
                <li><Link to="/contact" className="hover:text-[#FFC300] hover:opacity-100 transition-all opacity-70">Contact Us</Link></li>
                <li><a href="/#about" className="hover:text-[#FFC300] hover:opacity-100 transition-all uppercase tracking-[0.2em] text-[10px] font-black opacity-40">About us</a></li>
             </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 pt-12 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-black uppercase tracking-[0.5em] opacity-40">
        <p>© 2025, SSSS Home Foods</p>
        <p className="flex items-center gap-2">Made with <span className="text-red-500 animate-pulse text-sm">💖</span> skwebnext.in</p>
      </div>
      
      {/* Background Decorative Circles */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-yellow/5 rounded-full blur-3xl pointer-events-none" />
    </footer>
  );
}
