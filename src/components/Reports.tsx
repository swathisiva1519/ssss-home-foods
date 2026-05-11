import React from 'react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Download, 
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const interviewData = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 72 },
  { name: 'Wed', score: 68 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 82 },
  { name: 'Sat', score: 91 },
  { name: 'Sun', score: 88 },
];

const skillData = [
  { name: 'React', level: 95 },
  { name: 'System Design', level: 65 },
  { name: 'Algorithm', level: 78 },
  { name: 'Communication', level: 88 },
  { name: 'Leadership', level: 45 },
];

export function Reports() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Reports</h1>
          <p className="text-text-gray text-sm">Visualize your growth and identify areas for improvement.</p>
        </div>
        <div className="flex gap-3">
          <button className="secondary-button py-2 px-4 text-xs flex items-center gap-2">
            <Calendar className="w-4 h-4" /> This Month
          </button>
          <button className="primary-button py-2 px-4 text-xs flex items-center gap-2">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Score Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-blue" />
              Interview Performance Trend
            </h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-blue" />
                <span className="text-text-gray">Average Score</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={interviewData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #1F2937', borderRadius: '8px' }}
                  itemStyle={{ color: '#F9FAFB' }}
                />
                <Area type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Ratings */}
        <div className="glass-card p-6">
          <h3 className="font-bold mb-8 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-success" />
            Skill Distribution
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#F9FAFB', fontSize: 11}} width={100} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#111827', border: '1px solid #1F2937', borderRadius: '8px' }} />
                <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={20}>
                  {skillData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.level > 80 ? '#10B981' : entry.level > 60 ? '#3B82F6' : '#EF4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {[
          { label: 'Completion Rate', val: '94%', icon: CheckCircle2, color: 'text-success' },
          { label: 'Avg Persistence', val: '18m', icon: Clock, color: 'text-primary-blue' },
          { label: 'Critique Focus', val: 'Design', icon: AlertCircle, color: 'text-yellow-500' },
          { label: 'Jobs Unlocked', val: '24', icon: TrendingUp, color: 'text-primary-blue' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex gap-4 items-center">
              <div className="p-2 bg-white/5 rounded-lg">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-text-gray">{stat.label}</p>
                <p className="text-xl font-bold">{stat.val}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
