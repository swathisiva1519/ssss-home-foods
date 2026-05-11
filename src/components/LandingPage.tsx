import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  MessageSquare, 
  BarChart3, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Layout
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-primary-blue p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">HireMind AI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="text-text-gray hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-text-gray hover:text-white transition-colors">Pricing</a>
            <Link to="/login" className="text-text-gray hover:text-white transition-colors">Login</Link>
            <Link to="/dashboard" className="primary-button text-sm py-2">Get Started</Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-dark-bg border-b border-border p-4 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-text-gray" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#pricing" className="text-text-gray" onClick={() => setIsOpen(false)}>Pricing</a>
            <Link to="/login" className="text-text-gray" onClick={() => setIsOpen(false)}>Login</Link>
            <Link to="/dashboard" className="primary-button text-center" onClick={() => setIsOpen(false)}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-blue/10 rounded-full blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-blue/10 border border-primary-blue/20 rounded-full text-primary-blue text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>AI-Powered Career Evolution</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Crack Interviews <br />
            <span className="text-primary-blue">with AI</span>
          </h1>
          <p className="text-xl text-text-gray mb-8 max-w-lg leading-relaxed">
            AI-powered resume analysis, mock interviews, and career guidance platform designed to land your dream job faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/dashboard" className="primary-button px-8 flex items-center justify-center gap-2">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="secondary-button px-8">
              Watch Demo
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-border border-2 border-dark-bg flex items-center justify-center text-xs font-bold text-text-gray">
                  U{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-text-gray">
              <span className="text-white font-bold">1,200+</span> candidates hired recently
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card p-6 aspect-video overflow-hidden shadow-2xl shadow-primary-blue/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-success/20" />
              </div>
              <div className="px-3 py-1 bg-white/5 rounded-md text-xs font-mono text-text-gray">
                hiremind-dashboard.v1
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'ATS Score', val: '84%', color: 'text-primary-blue' },
                { label: 'Interviews', val: '12', color: 'text-success' },
                { label: 'Skill Rating', val: 'A+', color: 'text-yellow-400' }
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 p-4 rounded-lg border border-white/5">
                  <p className="text-[10px] text-text-gray uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className={cn("text-xl font-bold", stat.color)}>{stat.val}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/5 rounded-lg border border-white/5 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary-blue/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary-blue" />
                </div>
                <p className="text-sm font-medium">AI Suggestions</p>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-primary-blue/20 rounded-full w-full" />
                <div className="h-2 bg-primary-blue/20 rounded-full w-4/5" />
                <div className="h-2 bg-primary-blue/10 rounded-full w-3/4" />
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3 animate-bounce shadow-xl">
             <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-success" />
             </div>
             <div>
                <p className="text-xs text-text-gray">Resume Quality</p>
                <p className="text-sm font-bold">Excellent</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Features() {
  const features = [
    {
      icon: FileText,
      title: "ATS Resume Analyzer",
      desc: "Get instant scores and detailed feedback on how to bypass Automated Tracking Systems."
    },
    {
      icon: MessageSquare,
      title: "AI Mock Interviews",
      desc: "Practice with our adaptive AI that asks role-specific questions and provides real-time feedback."
    },
    {
      icon: BarChart3,
      title: "Career Tracking",
      desc: "Visualize your progress, track applications, and see your skill growth over time."
    },
    {
      icon: Zap,
      title: "Smart Suggestions",
      desc: "Receive personalized tips on which skills to learn next based on current market trends."
    }
  ];

  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Master Your Career Journey</h2>
        <p className="text-text-gray max-w-2xl mx-auto">
          Everything you need to go from applicant to top candidate in any industry.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="glass-card p-8 group transition-colors hover:border-primary-blue/50"
          >
            <div className="bg-primary-blue/10 p-3 rounded-lg w-fit mb-6 group-hover:bg-primary-blue/20 transition-colors">
              <f.icon className="w-6 h-6 text-primary-blue" />
            </div>
            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
            <p className="text-text-gray text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      desc: "Perfect for students starting their career journey.",
      features: ["5 AI Resume Scans", "2 Mock Interviews", "Basic Career Chat", "Email Support"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      desc: "For serious candidates looking for an edge.",
      features: ["Unlimited Resume Scans", "Unlimited Interviews", "Priority AI Coaching", "ATS keyword generator", "PDF Reports"],
      cta: "Upgrade to Pro",
      popular: true
    },
    {
      name: "Team",
      price: "$49",
      period: "/month",
      desc: "For placement cells and career consultants.",
      features: ["Everything in Pro", "Bulk Resume Analysis", "Candidate Leaderboards", "Custom Interview Scenarios"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
        <p className="text-text-gray max-w-2xl mx-auto">Choose the plan that fits your career goals.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div key={i} className={cn(
            "glass-card p-8 flex flex-col relative",
            plan.popular ? "border-primary-blue/50 ring-1 ring-primary-blue/50" : ""
          )}>
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-blue text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Most Popular
              </span>
            )}
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold">{plan.price}</span>
              {plan.period && <span className="text-text-gray">{plan.period}</span>}
            </div>
            <p className="text-sm text-text-gray mb-8 leading-relaxed h-12">{plan.desc}</p>
            <div className="space-y-4 mb-8 flex-1">
              {plan.features.map(f => (
                <div key={f} className="flex items-center gap-3 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className={cn(
              "w-full py-3 rounded-xl font-bold transition-all",
              plan.popular ? "bg-primary-blue text-white hover:bg-blue-600" : "bg-white/5 text-white hover:bg-white/10 border border-border"
            )}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const feedbacks = [
    { name: "Ananya Iyer", role: "Software Engineer at Google", text: "HireMind AI's resume analyzer caught keywords I completely missed. I got the interview call within 3 days of updating!" },
    { name: "Vivek Rathod", role: "Product Manager", text: "The AI mock interviews are scarily realistic. It helped me overcome my stammering and boost my confidence significantly." },
    { name: "Sarah Khan", role: "Data Scientist", text: "I love the detailed reports. Seeing my technical accuracy climb week-over-week was the motivation I needed." }
  ];

  return (
    <section className="py-24 bg-primary-blue/5">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">Loved by Successful Candidates</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {feedbacks.map((f, i) => (
            <div key={i} className="glass-card p-8 italic text-text-gray relative">
               <span className="absolute top-4 left-4 text-6xl text-primary-blue/10 leading-none font-serif">"</span>
               <p className="mb-6 relative z-10 leading-relaxed text-sm">"{f.text}"</p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-border" />
                  <div>
                    <h4 className="text-white font-bold text-sm not-italic">{f.name}</h4>
                    <p className="text-[10px] uppercase font-bold text-primary-blue not-italic">{f.role}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
