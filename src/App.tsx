/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar, Hero, BestSellers, ShopGrid, Testimonials, FounderSection, Footer } from './components/SSSSHome';
import { ProductPage } from './components/ProductPage';
import { CartPage } from './components/CartPage';
import { TrackingPage } from './components/TrackingPage';
import { CheckoutPage } from './components/CheckoutPage';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { WishlistPage } from './components/WishlistPage';
import { ShopPage } from './components/ShopPage';
import { PrivacyPolicy, RefundPolicy, ShippingPolicy, TermsConditions, ContactUs } from './components/PolicyPages';

function MainPage() {
  return (
    <div className="bg-[#FAF3E0] min-h-screen">
      <Navbar />
      <Hero />
      <BestSellers />
      
      {/* Mid-Promotion Banner (from categories) */}
      <section className="py-12 bg-[#331004]">
        <div className="max-w-[1600px] mx-auto px-8 flex flex-col lg:flex-row justify-between items-center gap-10">
           <div className="flex flex-col text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl font-black text-[#FFC300] uppercase tracking-tighter mb-2">Taste the tradition</h2>
              <p className="text-white/60 font-bold uppercase tracking-[0.3em] text-xs">Pure homemade flavors delivered worldwide</p>
           </div>
           <button className="bg-white text-[#331004] px-12 py-4 rounded-full font-black uppercase tracking-widest hover:bg-[#FFC300] transition-all shadow-xl">
             Order Now
           </button>
        </div>
      </section>

      <ShopGrid />
      <Testimonials />
      <FounderSection />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/track" element={<TrackingPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            
            {/* Shop route */}
            <Route path="/shop" element={<ShopPage />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </WishlistProvider>
  );
}

