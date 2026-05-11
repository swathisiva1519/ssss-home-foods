import React from 'react';
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  Link as LinkIcon, 
  Github, 
  Linkedin,
  Shield,
  Bell,
  CreditCard,
  ChevronRight,
  Camera
} from 'lucide-react';
import { motion } from 'motion/react';

export function Profile() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="relative">
         <div className="h-40 w-full bg-gradient-to-r from-primary-blue/20 to-purple-500/20 rounded-2xl border border-border" />
         <div className="absolute -bottom-12 left-8 flex items-end gap-6">
            <div className="relative group">
               <div className="w-32 h-32 rounded-2xl bg-card-bg border-4 border-dark-bg overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" alt="Profile" className="w-full h-full object-cover" />
               </div>
               <button className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white rounded-2xl">
                  <Camera className="w-6 h-6" />
               </button>
            </div>
            <div className="pb-4">
               <h1 className="text-2xl font-bold">Rahul Sharma</h1>
               <p className="text-text-gray text-sm">Full Stack Developer • Mumbai, India</p>
            </div>
         </div>
      </div>

      <div className="pt-16 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h3 className="font-bold mb-6">Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', value: 'Rahul Sharma', icon: User },
                { label: 'Email', value: 'rahul.s@example.com', icon: Mail },
                { label: 'Location', value: 'Mumbai, MH', icon: MapPin },
                { label: 'Current Role', value: 'SDE-2 at TechFlow', icon: Briefcase },
              ].map(info => (
                <div key={info.label} className="space-y-1">
                   <p className="text-[10px] text-text-gray uppercase font-bold">{info.label}</p>
                   <div className="flex items-center gap-2 text-sm">
                      <info.icon className="w-4 h-4 text-primary-blue" />
                      <span>{info.value}</span>
                   </div>
                </div>
              ))}
            </div>
            <button className="primary-button text-xs py-2 px-6 mt-8">Edit Profile</button>
          </div>

          <div className="glass-card p-6 text-sm">
            <h3 className="font-bold mb-6">Connected Accounts</h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                     <Github className="w-5 h-5" />
                     <div>
                        <p className="font-bold">GitHub</p>
                        <p className="text-[10px] text-text-gray">github.com/rahul-codes</p>
                     </div>
                  </div>
                  <button className="text-[10px] uppercase font-bold text-text-gray hover:text-white">Disconnect</button>
               </div>
               <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                     <Linkedin className="w-5 h-5 text-blue-400" />
                     <div>
                        <p className="font-bold">LinkedIn</p>
                        <p className="text-[10px] text-text-gray">linkedin.com/in/rahulsharma</p>
                     </div>
                  </div>
                  <button className="text-[10px] uppercase font-bold text-text-gray hover:text-white">Disconnect</button>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-text-gray">Settings</h3>
            <div className="space-y-2">
               {[
                 { label: 'Notifications', icon: Bell },
                 { label: 'Security', icon: Shield },
                 { label: 'Billing', icon: CreditCard },
               ].map(item => (
                 <button key={item.label} className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-all group">
                   <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-text-gray group-hover:text-primary-blue" />
                      <span className="text-sm">{item.label}</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-text-gray" />
                 </button>
               ))}
            </div>
          </div>

          <div className="glass-card p-6 bg-primary-blue/5 border-primary-blue/30 overflow-hidden relative">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-20 h-20" />
             </div>
             <p className="text-xs font-bold mb-2">Upgrade to Pro</p>
             <p className="text-[10px] text-text-gray mb-4">Unlock unlimited mock interviews and expert resume teardowns.</p>
             <button className="w-full primary-button py-2 text-xs">View Plans</button>
          </div>
        </div>
      </div>
    </div>
  );
}
