import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-blue/5 rounded-full blur-[120px] -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="bg-primary-blue p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">HireMind AI</span>
          </Link>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-text-gray text-sm">Elevate your career today.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-gray uppercase tracking-wider">Email Address</label>
            <div className="relative">
               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-gray" />
               <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-white/5 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary-blue transition-all"
               />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-text-gray uppercase tracking-wider">Password</label>
              <button type="button" className="text-[10px] text-primary-blue hover:underline">Forgot password?</button>
            </div>
            <div className="relative">
               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-gray" />
               <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full bg-white/5 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary-blue transition-all"
               />
            </div>
          </div>

          <button type="submit" className="w-full primary-button flex items-center justify-center gap-2 mt-6">
            Sign In <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8">
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-card-bg px-4 text-text-gray">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="secondary-button py-2.5 flex items-center justify-center gap-2 text-xs">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" /> Google
            </button>
            <button className="secondary-button py-2.5 flex items-center justify-center gap-2 text-xs">
              <Github className="w-4 h-4" /> GitHub
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-text-gray">
          Don't have an account? <Link to="/login" className="text-primary-blue hover:underline font-medium">Get started for free</Link>
        </p>
      </motion.div>
    </div>
  );
}
