import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Mic2, 
  MessageSquare, 
  BarChart2, 
  User, 
  Settings, 
  LogOut,
  Bell,
  Search,
  ChevronRight,
  TrendingUp,
  Award,
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Link, useLocation } from 'react-router-dom';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FileText, label: 'Resume Analyzer', path: '/dashboard/resume' },
  { icon: Mic2, label: 'AI Interview', path: '/dashboard/interview' },
  { icon: MessageSquare, label: 'AI Chat', path: '/dashboard/chat' },
  { icon: BarChart2, label: 'Reports', path: '/dashboard/reports' },
];

const secondaryItems = [
  { icon: User, label: 'Profile', path: '/dashboard/profile' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-border h-screen sticky top-0 hidden lg:flex flex-col bg-card-bg/30">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-primary-blue p-1.5 rounded-lg">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold">HireMind AI</span>
        </div>

        <nav className="space-y-1">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  isActive 
                    ? "bg-primary-blue/10 text-primary-blue" 
                    : "text-text-gray hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-1 border-t border-border">
        {secondaryItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-text-gray hover:bg-white/5 hover:text-white transition-all"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-danger hover:bg-danger/10 transition-all text-left">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}

export function TopNav() {
  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-dark-bg/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-gray group-focus-within:text-primary-blue transition-colors" />
          <input 
            type="text" 
            placeholder="Search for skills, jobs, or feedback..."
            className="w-full bg-white/5 border border-border rounded-lg pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-primary-blue transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-text-gray hover:text-white relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-blue rounded-full border-2 border-dark-bg" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Rahul Sharma</p>
            <p className="text-[10px] text-text-gray">Software Engineer</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-blue/20 flex items-center justify-center border border-primary-blue/30 font-bold text-primary-blue">
            RS
          </div>
        </div>
      </div>
    </header>
  );
}

export function DashboardHome() {
  const stats = [
    { label: 'ATS Score', val: '84%', trend: '+12%', icon: TrendingUp },
    { label: 'Interviews', val: '12', trend: 'Completed', icon: Award },
    { label: 'Skill Rating', val: 'A+', trend: 'Top 5%', icon: TrendingUp },
    { label: 'Time Saved', val: '45h', trend: 'This month', icon: Clock },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold mb-1">Welcome back, Rahul!</h1>
          <p className="text-text-gray text-sm">Your career journey is looking strong. Here's what's happening.</p>
        </div>
        <button className="primary-button text-sm py-2 px-4 flex items-center gap-2">
          New Interview <Mic2 className="w-4 h-4" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <stat.icon className="w-5 h-5 text-primary-blue" />
              </div>
              <span className="text-[10px] font-bold text-success bg-success/10 px-2 py-1 rounded-full uppercase">
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-text-gray mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.val}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <div className="p-6 border-b border-border flex justify-between items-center bg-white/5">
            <h3 className="font-bold">Recent Resume Analysis</h3>
            <button className="text-sm text-primary-blue hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-border">
            {[1,2,3].map(i => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-card-bg border border-border rounded-lg flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium">SDE-2_Resume_Final.pdf</p>
                    <p className="text-xs text-text-gray">Analyzed 2 days ago • Google SDE-2 Role</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">92%</p>
                  <p className="text-[10px] uppercase text-success font-bold">Match</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggestions Box */}
        <div className="glass-card p-6 bg-primary-blue/5 border-primary-blue/20">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 bg-primary-blue rounded-xl flex items-center justify-center shadow-lg shadow-primary-blue/20">
                <TrendingUp className="w-6 h-6 text-white" />
             </div>
             <h3 className="font-bold">AI Recommended</h3>
          </div>
          
          <div className="space-y-4">
             {[
               { title: 'System Design', reason: 'Common in SDE-2 roles', link: 'Practice Interview' },
               { title: 'Microservices', reason: 'Match for Netflix JD', link: 'Analyze Resume' },
               { title: 'Kubernetes', reason: 'Missing skill in resume', link: 'Learn Basics' }
             ].map((rec, i) => (
               <div key={i} className="bg-dark-bg/50 border border-border p-4 rounded-xl">
                  <p className="font-bold text-sm mb-1">{rec.title}</p>
                  <p className="text-xs text-text-gray mb-3">{rec.reason}</p>
                  <button className="text-[10px] font-bold text-primary-blue flex items-center gap-1 hover:gap-2 transition-all">
                    {rec.link} <ExternalLink className="w-3 h-3" />
                  </button>
               </div>
             ))}
          </div>

          <button className="w-full mt-6 py-3 bg-white/5 border border-border text-xs font-bold rounded-xl hover:bg-white/10 transition-all uppercase tracking-widest">
            View Career Path
          </button>
        </div>
      </div>
    </div>
  );
}
