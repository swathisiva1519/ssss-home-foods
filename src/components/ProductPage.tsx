import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Check, 
  Truck, 
  ShieldCheck,
  PackageCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { ReviewsSection } from './Reviews';
import { Navbar, Footer } from './SSSSHome';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

import { products, Product } from '../constants/products';

export function ProductPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = React.useState(1);
  const [selectedWeight, setSelectedWeight] = React.useState("250g");
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const product = products.find(p => p.id === Number(id)) || products[0];

  const weightOptions = [
    { label: "250g", multiplier: 1 },
    { label: "500g", multiplier: 1.8 },
    { label: "1kg", multiplier: 3.4 },
    { label: "2kg", multiplier: 6.5 },
  ];

  const currentPrice = Math.round(product.price * (weightOptions.find(w => w.label === selectedWeight)?.multiplier || 1));

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedWeight, currentPrice);
  };

  return (
    <div className="bg-[#FAF3E0] min-h-screen">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-8 lg:px-20 pt-44 pb-32">
        <Link to="/" className="inline-flex items-center gap-3 text-[#331004] hover:text-primary-orange mb-12 transition-all group text-xs font-black uppercase tracking-[0.3em]">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> Back to Shop
        </Link>
 
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group relative bg-white">
               <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute top-10 left-10">
                 <span className="bg-primary-orange text-white px-8 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">{product.category}</span>
               </div>
            </div>
          </motion.div>
 
          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
               <div>
                 <h1 className="text-6xl lg:text-7xl font-black text-[#331004] leading-tight uppercase tracking-tight mb-2">{product.name}</h1>
                 <p className="text-primary-orange font-black text-xs uppercase tracking-[0.4em] flex items-center gap-2">
                    <span className="w-8 h-px bg-primary-orange"></span> Handcrafted Fresh on Order
                 </p>
               </div>
               <div className="flex gap-4">
                 <button 
                  onClick={() => toggleWishlist(product)}
                  className="p-5 rounded-full bg-white shadow-xl hover:bg-[#FFC300] transition-all text-[#331004]"
                 >
                   <Heart className={cn("w-6 h-6", isInWishlist(product.id) && "fill-primary-orange text-primary-orange")} />
                 </button>
                 <button className="p-5 rounded-full bg-white shadow-xl hover:bg-[#FFC300] transition-all text-[#331004]"><Share2 className="w-6 h-6" /></button>
               </div>
            </div>
 
            <p className="text-5xl font-black text-[#331004] mb-12 tracking-tighter">₹{currentPrice}</p>
 
            <div className="space-y-12">
               {/* Weight Selection */}
               <div>
                  <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40 mb-6">Select weight</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {weightOptions.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => setSelectedWeight(opt.label)}
                        className={cn(
                          "py-4 rounded-2xl border-4 font-black text-sm transition-all shadow-md",
                          selectedWeight === opt.label 
                            ? "border-[#FFC300] bg-white text-[#331004] scale-105"
                            : "border-transparent bg-white/50 text-[#331004]/60 hover:border-[#FFC300]/30"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
               </div>
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40 mb-4">The Story</h4>
                   <p className="text-xl lg:text-2xl text-[#331004]/80 leading-relaxed font-serif italic">"{product.desc || 'A traditional recipe passed down through generations, made with love and purity.'}"</p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
                   <div className="flex h-16 bg-white rounded-2xl shadow-lg border border-[#331004]/5 overflow-hidden">
                     <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-8 hover:bg-[#FFC300] transition-colors font-black text-xl">-</button>
                     <div className="px-10 flex items-center justify-center font-black text-xl min-w-[80px]">{quantity}</div>
                     <button onClick={() => setQuantity(quantity + 1)} className="px-8 hover:bg-[#FFC300] transition-colors font-black text-xl">+</button>
                   </div>
                   <button 
                     onClick={handleAddToCart}
                     className="bg-[#331004] text-white flex-1 h-16 rounded-2xl font-black text-lg uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-primary-orange transition-all shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
                   >
                     <ShoppingBag className="w-6 h-6" /> Add to Cart
                   </button>
                </div>

                <div className="grid grid-cols-3 gap-6 pt-12 border-t border-[#331004]/10">
                   <div className="flex flex-col items-center text-center gap-3">
                     <div className="bg-white p-3 rounded-2xl shadow-md">
                       <Truck className="w-6 h-6 text-primary-orange" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-widest text-[#331004]/60">Free Delivery</span>
                   </div>
                   <div className="flex flex-col items-center text-center gap-3 border-x border-[#331004]/10">
                     <div className="bg-white p-3 rounded-2xl shadow-md">
                       <ShieldCheck className="w-6 h-6 text-primary-orange" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-widest text-[#331004]/60">Quality Assured</span>
                   </div>
                   <div className="flex flex-col items-center text-center gap-3">
                     <div className="bg-white p-3 rounded-2xl shadow-md">
                       <PackageCheck className="w-6 h-6 text-primary-orange" />
                     </div>
                     <span className="text-[10px] font-black uppercase tracking-widest text-[#331004]/60">Secure Pack</span>
                   </div>
                </div>

                <div className="bg-[#331004] rounded-[2.5rem] p-10 border border-white/10 shadow-2xl">
                   <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#FFC300] mb-8">Pure Ingredients</h4>
                   <div className="flex flex-wrap gap-3">
                     {(product.ingredients || 'Handpicked Spices, Love, Tradition').split(', ').map(ing => (
                       <span key={ing} className="bg-white/10 text-white px-5 py-2 rounded-full text-xs font-bold border border-white/10 flex items-center gap-2">
                         <Check className="w-4 h-4 text-[#25D366]" /> {ing}
                       </span>
                     ))}
                   </div>
                </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewsSection productId={Number(id)} />
      </main>

      <Footer />
    </div>
  );
}
