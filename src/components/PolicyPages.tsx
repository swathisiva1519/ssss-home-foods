import React from 'react';
import { Navbar, Footer } from './SSSSHome';

const PolicyLayout = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="bg-[#FAF3E0] min-h-screen">
    <Navbar />
    <main className="pt-32 pb-24 px-8 lg:px-20 max-w-4xl mx-auto">
      <h1 className="text-5xl font-black text-[#432818] uppercase tracking-tighter mb-12 border-b border-[#331004]/10 pb-6">{title}</h1>
      <div className="prose prose-brown max-w-none text-[#432818]/80 font-medium">
        {children}
      </div>
    </main>
    <Footer />
  </div>
);

export const PrivacyPolicy = () => (
  <PolicyLayout title="Privacy Policy">
    <p className="mb-6">At SSSS Home Foods, accessible from sssshomefoods.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by SSSS Home Foods and how we use it.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Information we collect</h2>
    <p className="mb-4">The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.</p>
    <p className="mb-4">If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.</p>
  </PolicyLayout>
);

export const RefundPolicy = () => (
  <PolicyLayout title="Refund and Returns Policy">
    <p className="mb-6">Our priority is your satisfaction. Since we deal in perishable homemade food items, we have a specific policy regarding refunds and returns.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Returns</h2>
    <p className="mb-4">Due to the nature of our products (pickles, powders, sweets), we generally do not accept returns. However, if you receive a damaged or incorrect product, please notify us within 24 hours of delivery.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Refunds</h2>
    <p className="mb-4">Refunds are processed only in cases of clear quality issues or non-delivery. Once approved, the refund will be processed to your original method of payment within 7-10 business days.</p>
  </PolicyLayout>
);

export const ShippingPolicy = () => (
  <PolicyLayout title="Shipping Policy">
    <p className="mb-6">We strive to deliver our homemade goodness to your doorstep as fresh and fast as possible.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Shipping Times</h2>
    <p className="mb-4">Most orders are processed within 1-2 business days. Delivery typically takes 3-7 business days depending on your location in India.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Shipping Costs</h2>
    <p className="mb-4">Shipping charges for your order will be calculated and displayed at checkout.</p>
  </PolicyLayout>
);

export const TermsConditions = () => (
  <PolicyLayout title="Terms and Conditions">
    <p className="mb-6">Welcome to SSSS Home Foods!</p>
    <p className="mb-4">These terms and conditions outline the rules and regulations for the use of SSSS Home Foods's Website.</p>
    <p className="mb-4">By accessing this website we assume you accept these terms and conditions. Do not continue to use SSSS Home Foods if you do not agree to take all of the terms and conditions stated on this page.</p>
    <h2 className="text-2xl font-bold text-[#432818] mb-4">Cookies</h2>
    <p className="mb-4">We employ the use of cookies. By accessing SSSS Home Foods, you agreed to use cookies in agreement with the SSSS Home Foods's Privacy Policy.</p>
  </PolicyLayout>
);

export const ContactUs = () => (
  <PolicyLayout title="Contact Us">
    <p className="mb-6">We'd love to hear from you! Whether you have a question about our traditional recipes, an order, or just want to say Namaste, we're here to help.</p>
    <div className="grid md:grid-cols-2 gap-12 mt-12">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-[#432818]">Get in Touch</h2>
        <div className="space-y-4">
          <p><strong>Trade Name:</strong> SSSS Home Foods</p>
          <p><strong>Address:</strong> Gunur, 500000, AP, India.</p>
          <p><strong>Phone:</strong> +91 9999999999</p>
          <p><strong>Email:</strong> sssshomefoods@gmail.com</p>
          <p><strong>Support Timings:</strong> 10:00 AM - 07:00 PM</p>
        </div>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-[#331004]/10">
        <h3 className="text-xl font-bold mb-6">Send us a Message</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-xl bg-[#F9F0E6] outline-none" />
          <input type="email" placeholder="Your Email" className="w-full px-6 py-4 rounded-xl bg-[#F9F0E6] outline-none" />
          <textarea placeholder="Your Message" rows={4} className="w-full px-6 py-4 rounded-xl bg-[#F9F0E6] outline-none resize-none"></textarea>
          <button className="w-full bg-[#331004] text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-primary-orange transition-all">Submit</button>
        </form>
      </div>
    </div>
  </PolicyLayout>
);
