import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Trash2, ChevronLeft } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Navbar, Footer } from './SSSSHome';
import { cn } from '../lib/utils';

export function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="bg-[#FAF3E0] min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-24 px-8 lg:px-20 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 border-b border-[#331004]/10 pb-10">
          <div>
            <Link to="/" className="flex items-center gap-2 text-[#331004]/60 font-bold uppercase tracking-widest text-xs hover:text-primary-orange transition-colors mb-4 group">
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <h1 className="text-5xl lg:text-7xl font-black text-[#432818] uppercase tracking-tighter">Your Wishlist</h1>
            <p className="text-[#331004]/60 font-medium text-lg mt-2 font-serif italic">Saved with love for later...</p>
          </div>
          <div className="bg-white px-8 py-4 rounded-3xl border-2 border-[#331004]/5 shadow-xl flex items-center gap-4">
             <div className="w-12 h-12 bg-[#FFC300] rounded-2xl flex items-center justify-center text-[#331004]">
                <Heart className="w-6 h-6 fill-current" />
             </div>
             <div>
                <p className="text-2xl font-black text-[#331004]">{wishlist.length}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Items Saved</p>
             </div>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-32 h-32 bg-[#432818]/5 rounded-full flex items-center justify-center mb-8">
              <Heart className="w-16 h-16 text-[#432818]/20" />
            </div>
            <h2 className="text-4xl font-black text-[#432818] mb-4">Your wishlist is empty</h2>
            <p className="text-xl text-[#432818]/60 font-medium font-serif italic max-w-md mx-auto mb-10">
              Browse our traditional homemade foods and save your favorites here.
            </p>
            <Link to="/#shop" className="bg-[#432818] text-white px-12 py-5 rounded-2xl text-lg font-black hover:bg-primary-orange transition-all shadow-xl uppercase tracking-widest">
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <AnimatePresence>
              {wishlist.map((p) => (
                <motion.div 
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col group bg-white rounded-[3rem] p-4 shadow-xl border border-[#331004]/5 relative"
                >
                  <button 
                    onClick={() => toggleWishlist(p)}
                    className="absolute top-8 right-8 z-20 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-primary-orange hover:scale-110 transition-transform"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>

                  <Link to={`/product/${p.id}`} className="block relative aspect-square overflow-hidden rounded-[2.5rem] mb-6">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </Link>

                  <div className="px-4 pb-4 space-y-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-orange mb-1">{p.category}</p>
                      <h3 className="text-2xl font-black text-[#432818] leading-tight mb-2">{p.name}</h3>
                      <p className="text-2xl font-black text-[#432818]">₹{p.price}.00</p>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(p, 1, "250g", p.price)}
                      className="w-full bg-[#432818] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-orange transition-all shadow-md group-hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add To Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
