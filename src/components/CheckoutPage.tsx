import React from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  ChevronRight,
  CheckCircle2,
  Smartphone
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Navbar, Footer } from './SSSSHome';
import { cn } from '../lib/utils';

export function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const shipping = cartTotal > 999 ? 0 : 50;
  const total = cartTotal + shipping;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      clearCart();
    }, 2000);
  };

  if (success) {
    return (
      <div className="bg-[#FAF3E0] min-h-screen">
        <Navbar />
        <main className="max-w-[1600px] mx-auto px-8 lg:px-20 pt-44 pb-32 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#331004] p-24 rounded-[4rem] text-white shadow-2xl relative overflow-hidden max-w-4xl mx-auto"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="w-24 h-24 bg-[#25D366] text-white rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl scale-110">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-7xl font-black mb-6 uppercase tracking-tighter">Flavor Locked In!</h1>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">Your order <span className="text-[#FFC300] font-black underline">#SSSS-98234</span> has been placed successfully. We'll start preparing your fresh batch soon.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/track" className="bg-[#FFC300] text-[#331004] px-16 py-6 rounded-3xl font-black text-xl uppercase tracking-widest hover:bg-white transition-all shadow-xl">Track Order</Link>
              <Link to="/" className="bg-white/10 text-white px-16 py-6 rounded-3xl font-black text-xl uppercase tracking-widest hover:bg-white/20 transition-all border border-white/10">Back to Home</Link>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[#FAF3E0] min-h-screen font-sans">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-8 lg:px-20 pt-44 pb-32">
        <Link to="/cart" className="inline-flex items-center gap-3 text-[#331004] hover:text-primary-orange mb-12 transition-all group text-xs font-black uppercase tracking-[0.3em]">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> Back to Cart
        </Link>
 
        <div className="grid lg:grid-cols-3 gap-20">
          {/* Checkout Steps */}
          <div className="lg:col-span-2 space-y-12">
            <h1 className="text-7xl font-black text-[#331004] mb-16 uppercase tracking-tighter">Checkout</h1>
            
            {/* Step 1: Shipping */}
            <div className={cn(
              "bg-white p-12 rounded-[3rem] shadow-2xl transition-all duration-500",
              step === 1 ? "border-4 border-[#FFC300]" : "opacity-40 grayscale"
            )}>
               <div className="flex items-center gap-6 mb-12">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-[#331004] text-[#FFC300] flex items-center justify-center text-2xl font-black shadow-lg">1</div>
                  <h3 className="text-3xl font-black text-[#331004] uppercase tracking-tight">Shipping Information</h3>
               </div>
               
               {step === 1 && (
                 <div className="grid sm:grid-cols-2 gap-8 animate-in fade-in slide-in-from-top-4">
                    <div className="space-y-3">
                       <label className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40">Full Name</label>
                       <input type="text" placeholder="Rahul Sharma" className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-2xl p-5 text-lg font-bold focus:outline-none focus:border-[#FFC300] transition-all" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40">Phone Number</label>
                       <input type="tel" placeholder="+91 98765 43210" className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-2xl p-5 text-lg font-bold focus:outline-none focus:border-[#FFC300] transition-all" />
                    </div>
                    <div className="sm:col-span-2 space-y-3">
                       <label className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40">Street Address</label>
                       <input type="text" placeholder="Flat 402, Sai Residency" className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-2xl p-5 text-lg font-bold focus:outline-none focus:border-[#FFC300] transition-all" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40">City</label>
                       <input type="text" placeholder="Hyderabad" className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-2xl p-5 text-lg font-bold focus:outline-none focus:border-[#FFC300] transition-all" />
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black uppercase tracking-[0.3em] text-[#331004]/40">Pincode</label>
                       <input type="text" placeholder="500037" className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-2xl p-5 text-lg font-bold focus:outline-none focus:border-[#FFC300] transition-all" />
                    </div>
                    <button onClick={() => setStep(2)} className="sm:col-span-2 bg-[#331004] text-white h-20 rounded-[2rem] font-black text-xl uppercase tracking-widest hover:bg-primary-orange transition-all shadow-2xl mt-4">Continue to Payment</button>
                 </div>
               )}
 
               {step > 1 && (
                 <div className="flex justify-between items-center text-xl font-bold text-[#331004]/70 bg-[#FAF3E0]/30 p-6 rounded-2xl">
                   <p>Rahul Sharma • Flat 402, Sai Residency, Hyderabad</p>
                   <button onClick={() => setStep(1)} className="text-primary-orange uppercase text-sm font-black tracking-widest underline decoration-2 underline-offset-4">Edit</button>
                 </div>
               )}
            </div>
 
            {/* Step 2: Payment */}
            <div className={cn(
              "bg-white p-12 rounded-[3rem] shadow-2xl transition-all duration-500",
              step === 2 ? "border-4 border-[#FFC300]" : "opacity-40 grayscale"
            )}>
               <div className="flex items-center gap-6 mb-12">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-[#331004] text-[#FFC300] flex items-center justify-center text-2xl font-black shadow-lg">2</div>
                  <h3 className="text-3xl font-black text-[#331004] uppercase tracking-tight">Payment Method</h3>
               </div>
               
               {step === 2 && (
                 <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                    {[
                      { id: 'upi', label: 'UPI / PhonePe / GPay', icon: Smartphone, desc: 'Pay instantly using your favorite UPI app' },
                      { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'All major Indian cards are supported' },
                      { id: 'cod', label: 'Cash on Delivery', icon: Truck, desc: 'Simply pay when your flavors arrive' },
                    ].map((opt) => (
                      <label key={opt.id} className="flex gap-8 p-8 border-4 border-[#331004]/5 rounded-3xl cursor-pointer hover:border-[#FFC300] transition-all bg-[#FAF3E0]/10 group">
                        <input type="radio" name="payment" className="w-6 h-6 accent-[#331004] mt-1" />
                        <div className="flex-1">
                          <p className="text-2xl font-black text-[#331004] flex items-center gap-4 uppercase tracking-tight">
                            <opt.icon className="w-6 h-6 text-primary-orange" /> {opt.label}
                          </p>
                          <p className="text-sm font-bold text-[#331004]/40 uppercase tracking-widest mt-2">{opt.desc}</p>
                        </div>
                      </label>
                    ))}
                    <button 
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      className="bg-[#331004] text-white w-full h-24 rounded-[2.5rem] font-black text-2xl uppercase tracking-widest hover:bg-primary-orange transition-all shadow-2xl flex items-center justify-center gap-6 mt-10 active:scale-95"
                    >
                      {isProcessing ? "Processing..." : `Place Order (₹${total})`}
                    </button>
                 </div>
               )}
            </div>
          </div>
 
          {/* Right Summary */}
          <div className="space-y-10 lg:mt-40">
            <div className="bg-[#331004] p-12 rounded-[4rem] text-white shadow-2xl sticky top-40 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
               <h3 className="text-3xl font-black mb-10 text-[#FFC300] uppercase tracking-tight">Basket Items</h3>
               <div className="space-y-8 mb-12 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                  {cart.map((item, i) => (
                    <div key={i} className="flex gap-6 items-center group">
                       <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden shrink-0 shadow-lg scale-95 group-hover:scale-100 transition-transform">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1 min-w-0">
                          <p className="text-lg font-black truncate uppercase tracking-tight">{item.name}</p>
                          <p className="text-[10px] font-black text-[#FFC300] uppercase tracking-[0.3em] mt-1">{item.quantity} x {item.weight}</p>
                       </div>
                       <p className="text-xl font-black">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
               </div>
               
               <div className="space-y-6 pt-10 border-t border-white/10">
                  <div className="flex justify-between font-bold opacity-60">
                    <span className="uppercase tracking-widest text-xs">Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between font-bold opacity-60">
                    <span className="uppercase tracking-widest text-xs">Shipping</span>
                    <span className="text-[#25D366]">{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                  </div>
                  <div className="h-px bg-white/10 my-6" />
                  <div className="flex justify-between items-end gap-2">
                    <div className="flex flex-col">
                       <span className="uppercase tracking-[0.3em] text-[10px] text-[#FFC300] font-black mb-2">Total Pay</span>
                       <span className="text-5xl font-black tracking-tighter">₹{total}</span>
                    </div>
                  </div>
               </div>
 
               <div className="mt-12 flex items-center gap-4 text-white/40">
                  <ShieldCheck className="w-6 h-6 text-[#25D366]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] leading-relaxed">100% Secure Payment Portal<br/>Encrypted Transaction</span>
               </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
