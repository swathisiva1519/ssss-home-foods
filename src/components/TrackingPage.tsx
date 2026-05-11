import React from 'react';
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ArrowLeft,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar, Footer } from './SSSSHome';
import { cn } from '../lib/utils';

export function TrackingPage() {
  const [orderId, setOrderId] = React.useState('');
  const [isSearching, setIsSearching] = React.useState(false);
  const [trackingData, setTrackingData] = React.useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    setIsSearching(true);
    // Simulate lookup
    setTimeout(() => {
      setTrackingData({
        id: orderId,
        status: 'in_transit',
        customer: 'Swathi V',
        items: ['Mango Pickle', 'Gavvalu'],
        estimatedDelivery: 'Oct 28, 2023',
        steps: [
          { label: 'Order Placed', time: 'Oct 20, 10:30 AM', completed: true },
          { label: 'Being Prepared', time: 'Oct 21, 02:00 PM', completed: true },
          { label: 'Shipped', time: 'Oct 22, 09:00 AM', completed: true },
          { label: 'In Transit', time: 'Current Location: Vijayawada', completed: false, current: true },
          { label: 'Delivered', time: 'Expected by Oct 28', completed: false },
        ]
      });
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="bg-[#FAF3E0] min-h-screen font-sans">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-8 pt-44 pb-32">
        <Link to="/" className="inline-flex items-center gap-2 text-[#432818] hover:text-primary-orange mb-12 transition-colors text-xs font-black uppercase tracking-[0.2em]">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="text-center mb-16">
          <h1 className="text-6xl font-black text-[#432818] mb-6 uppercase tracking-tight">Track Your Order</h1>
          <p className="text-[#432818]/60 text-xl font-bold">Enter your order ID to see the status of your fresh flavors.</p>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-border mb-16">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-6">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#432818]/30" />
              <input 
                type="text" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Ex: #SSSS-123456"
                className="w-full bg-[#FAF3E0]/30 border-2 border-[#432818]/10 rounded-2xl pl-16 pr-6 py-5 focus:outline-none focus:border-primary-orange transition-all font-black text-lg placeholder:text-[#432818]/20"
              />
            </div>
            <button 
              type="submit" 
              disabled={isSearching}
              className="bg-[#331004] text-white px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-primary-orange transition-all shadow-xl disabled:opacity-50"
            >
              {isSearching ? "Searching..." : "Track Now"}
            </button>
          </form>
        </div>

        {trackingData && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Status Card */}
            <div className="bg-[#331004] p-10 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
               
               <div className="flex flex-col sm:flex-row justify-between items-center mb-12 pb-10 border-b border-white/10 gap-8 relative z-10">
                  <div className="text-center sm:text-left">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-[#FFC300] mb-2">Order ID</p>
                    <p className="text-4xl font-black">{trackingData.id}</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-[#FFC300] mb-2">Est. Delivery</p>
                    <p className="text-4xl font-black">{trackingData.estimatedDelivery}</p>
                  </div>
               </div>

               {/* Timeline */}
               <div className="relative pl-12 space-y-16 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-1 before:bg-white/10 relative z-10">
                  {trackingData.steps.map((step: any, i: number) => (
                    <div key={i} className="relative">
                      <div className={cn(
                        "absolute -left-12 top-0 w-10 h-10 rounded-full flex items-center justify-center transition-all z-10 shadow-lg border-4",
                        step.completed ? "bg-[#25D366] border-[#25D366] text-white" : step.current ? "bg-[#FFC300] border-[#FFC300] text-[#331004] animate-pulse" : "bg-[#331004] border-white/20 text-white/20"
                      )}>
                        {step.completed ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                      </div>
                      <div className="pt-1">
                        <h4 className={cn("text-2xl font-black uppercase tracking-tight", step.current ? "text-[#FFC300]" : "text-white")}>
                          {step.label}
                        </h4>
                        <p className="text-sm font-bold text-white/50 uppercase tracking-widest mt-2">{step.time}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
               <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-border">
                 <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary-orange mb-8 flex items-center gap-3">
                    <MapPin className="w-4 h-4" /> Shipping Address
                 </h4>
                 <p className="text-xl font-black text-[#432818] leading-relaxed">
                   Flat 402, Sai Residency,<br />
                   Balanagar, Hyderabad,<br />
                   Telangana - 500037
                 </p>
               </div>
               <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-border">
                 <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary-orange mb-8 flex items-center gap-3">
                    <Package className="w-4 h-4" /> Items in Order
                 </h4>
                 <ul className="text-xl space-y-4 font-black text-[#432818]">
                   {trackingData.items.map((item: string, i: number) => (
                     <li key={i} className="flex items-center gap-4">
                       <div className="w-3 h-3 rounded-full bg-[#FFC300]" /> {item}
                     </li>
                   ))}
                 </ul>
               </div>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
