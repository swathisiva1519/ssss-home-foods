import React from 'react';
import { 
  Trash2, 
  ChevronRight, 
  ArrowLeft, 
  ShoppingBag,
  Plus,
  Minus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Navbar, Footer } from './SSSSHome';

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="bg-[#FAF3E0] min-h-screen">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-8 lg:px-20 pt-44 pb-32">
        <Link to="/" className="inline-flex items-center gap-3 text-[#331004] hover:text-primary-orange mb-12 transition-all group text-xs font-black uppercase tracking-[0.3em]">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> Continue Shopping
        </Link>
 
        <h1 className="text-6xl font-black text-[#331004] mb-16 uppercase tracking-tight">Your Shopping Basket</h1>
 
        {cart.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-20">
            {/* List */}
            <div className="lg:col-span-2 space-y-8">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={item.id + item.weight}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white p-8 rounded-[3rem] shadow-xl border border-white flex flex-col sm:flex-row gap-10 relative group"
                  >
                    <div className="w-full sm:w-44 aspect-square rounded-[2rem] overflow-hidden shrink-0 border-4 border-[#FAF3E0] shadow-inner">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-3xl font-black text-[#331004] uppercase tracking-tight">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id, item.weight)}
                            className="bg-white p-3 rounded-full shadow-lg text-[#331004]/20 hover:text-red-500 transition-all border border-[#331004]/5"
                          >
                            <Trash2 className="w-6 h-6" />
                          </button>
                        </div>
                        <p className="text-xs font-black text-primary-orange uppercase tracking-[0.4em] mt-3">{item.weight}</p>
                      </div>
 
                      <div className="flex justify-between items-center mt-10">
                        <div className="flex h-14 bg-[#FAF3E0]/30 rounded-2xl border-4 border-white overflow-hidden shadow-sm">
                          <button onClick={() => updateQuantity(item.id, item.weight, item.quantity - 1)} className="px-6 hover:bg-[#FFC300] transition-colors font-black text-lg">-</button>
                          <div className="px-8 flex items-center justify-center font-black text-lg min-w-[50px]">{item.quantity}</div>
                          <button onClick={() => updateQuantity(item.id, item.weight, item.quantity + 1)} className="px-6 hover:bg-[#FFC300] transition-colors font-black text-lg">+</button>
                        </div>
                        <p className="text-3xl font-black text-[#331004]">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
 
            {/* Summary */}
            <div className="space-y-10">
              <div className="bg-[#331004] p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <h3 className="text-3xl font-black mb-10 text-[#FFC300] uppercase tracking-tight">Order Summary</h3>
                <div className="space-y-6 text-lg mb-12">
                  <div className="flex justify-between font-bold opacity-80">
                    <span className="uppercase tracking-widest text-xs">Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between font-bold opacity-80">
                    <span className="uppercase tracking-widest text-xs">Shipping</span>
                    <span className="text-[#25D366]">{cartTotal > 999 ? "FREE" : "₹50"}</span>
                  </div>
                  <div className="h-px bg-white/10 my-4" />
                  <div className="flex justify-between text-4xl">
                    <span className="font-black">Total</span>
                    <span className="font-black text-[#FFC300]">₹{cartTotal + (cartTotal > 999 ? 0 : 50)}</span>
                  </div>
                </div>
                <Link to="/checkout" className="w-full h-20 bg-[#FFC300] text-[#331004] flex items-center justify-center gap-4 rounded-[2rem] font-black text-xl uppercase tracking-widest hover:bg-white transition-all shadow-2xl">
                  Checkout <ChevronRight className="w-6 h-6" />
                </Link>
              </div>
 
              <div className="bg-white p-10 rounded-[3rem] shadow-xl border-4 border-[#331004]/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary-orange" />
                <p className="text-xs font-black text-[#331004]/60 flex items-center gap-3 uppercase tracking-widest mb-4">
                   <ShoppingBag className="w-5 h-5 text-primary-orange" /> Note
                </p>
                <p className="text-lg text-[#331004]/80 leading-relaxed font-serif italic">
                  "Since our products are made fresh on order, it takes 2-3 business days to prepare and ship your favorite flavors."
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-44 text-center bg-white rounded-[4rem] shadow-2xl border-4 border-dashed border-[#331004]/10">
            <div className="w-44 h-44 bg-[#FAF3E0] rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
               <ShoppingBag className="w-20 h-20 text-[#331004]/10" />
            </div>
            <h2 className="text-5xl font-black text-[#331004] mb-6 uppercase tracking-tighter">Your basket is empty</h2>
            <p className="text-xl font-bold text-[#331004]/40 mb-12">Looks like you haven't added any home-made flavors yet.</p>
            <Link to="/" className="bg-[#331004] text-white px-16 py-6 rounded-3xl font-black text-xl uppercase tracking-[0.2em] hover:bg-primary-orange transition-all shadow-2xl inline-flex items-center gap-4">
              Shop Bestsellers <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
