import React from 'react';
import { 
  Upload, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Search, 
  FileSearch, 
  Zap,
  Layout,
  BarChart,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function ResumeAnalyzer() {
  const [file, setFile] = React.useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [showResults, setShowResults] = React.useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      startAnalysis();
    }
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-bold mb-3">ATS Resume Analyzer</h1>
        <p className="text-text-gray">Upload your resume to see how well it matches your target job descriptions and get AI-powered improvement tips.</p>
      </div>

      {!showResults ? (
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div 
            className="glass-card border-dashed border-2 flex flex-col items-center justify-center p-12 hover:border-primary-blue/50 transition-all group cursor-pointer relative overflow-hidden"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const dropped = e.dataTransfer.files[0];
              if (dropped) {
                setFile(dropped);
                startAnalysis();
              }
            }}
          >
            {isAnalyzing && (
              <div className="absolute inset-0 bg-dark-bg/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                <div className="w-16 h-16 border-4 border-primary-blue border-t-transparent rounded-full animate-spin mb-4" />
                <p className="font-bold">Analyzing keywords...</p>
                <p className="text-xs text-text-gray mt-2">Checking ATS compatibility & structure</p>
              </div>
            )}
            
            <div className="bg-primary-blue/10 p-6 rounded-2xl mb-6 group-hover:bg-primary-blue/20 transition-all">
               <Upload className="w-10 h-10 text-primary-blue" />
            </div>
            <h3 className="text-xl font-bold mb-2">Drag and drop your resume</h3>
            <p className="text-text-gray text-sm mb-6">PDF or DOCX (Max 5MB)</p>
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              accept=".pdf,.docx" 
              onChange={handleUpload}
            />
            <button className="secondary-button text-sm py-2 px-8">Browse Files</button>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-lg">Why analyze your resume?</h3>
            {[
              { icon: FileSearch, title: 'Beat the Bots', desc: '90% of companies use ATS to filter resumes. We help you stay in the pile.' },
              { icon: Zap, title: 'Keyword Optimization', desc: 'We identify missing keywords from the job description and suggest where to add them.' },
              { icon: Search, title: 'Readability Check', desc: 'Ensure your formatting is parser-friendly for all major ATS platforms.' }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="p-2 bg-white/5 rounded-lg h-fit">
                  <feature.icon className="w-5 h-5 text-primary-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-text-gray leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8 pb-20">
          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="glass-card p-6 flex flex-col items-center text-center">
               <p className="text-sm font-bold text-text-gray mb-4 uppercase tracking-widest">ATS Compatibility</p>
               <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="64" cy="64" r="58" className="stroke-white/5 fill-none stroke-[8px]" />
                    <circle cx="64" cy="64" r="58" className="stroke-success fill-none stroke-[8px]" strokeDasharray={364} strokeDashoffset={364 * 0.16} strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-3xl font-bold">84%</span>
               </div>
               <p className="text-success text-sm font-bold">Excellent Format</p>
            </motion.div>

            <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{delay:0.1}} className="lg:col-span-2 glass-card p-6">
               <h3 className="font-bold mb-6 flex items-center gap-2">
                 <BarChart className="w-5 h-5 text-primary-blue" />
                 Skill Gap Analysis
               </h3>
               <div className="space-y-6">
                  {[
                    { label: 'React / Next.js', match: 100 },
                    { label: 'TypeScript', match: 85 },
                    { label: 'Cloud Architecture', match: 30 },
                  ].map(skill => (
                    <div key={skill.label} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                         <span>{skill.label}</span>
                         <span className={cn(skill.match < 50 ? "text-danger" : "text-success")}>{skill.match}% Match</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className={cn("h-full transition-all duration-1000", skill.match < 50 ? "bg-danger" : "bg-success")} style={{ width: `${skill.match}%` }} />
                      </div>
                    </div>
                  ))}
               </div>
            </motion.div>
          </div>

          <div className="glass-card p-8">
            <h3 className="font-bold text-xl mb-6">AI Suggestions for Improvement</h3>
            <div className="grid md:grid-cols-2 gap-6">
               {[
                 { title: 'Quantify Achievements', desc: 'Use more metrics to describe your impact. Instead of "Improved performance", use "Reduced page load speed by 40%".', impact: 'High' },
                 { title: 'Missing Key Skills', desc: 'The target role mentions Kubernetes 12 times. Consider adding this to your "Tools" section if you have experience.', impact: 'High' },
                 { title: 'Formatting Tip', desc: 'Your multi-column layout might confuse older parsers. We recommend a single-column layout for maximum compatibility.', impact: 'Medium' },
                 { title: 'Verb Usage', desc: 'Start your bullet points with strong action verbs like "Architected", "Spearheaded", or "Optimized".', impact: 'Low' }
               ].map((tip, i) => (
                 <div key={i} className="p-4 bg-white/5 border border-border rounded-xl">
                    <div className="flex justify-between items-start mb-3">
                       <h4 className="font-bold text-primary-blue">{tip.title}</h4>
                       <span className={cn(
                         "text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1",
                         tip.impact === 'High' ? "bg-danger/20 text-danger" : tip.impact === 'Medium' ? "bg-yellow-500/20 text-yellow-500" : "bg-primary-blue/20 text-primary-blue"
                       )}>
                         <AlertCircle className="w-3 h-3" /> {tip.impact} Impact
                       </span>
                    </div>
                    <p className="text-xs text-text-gray leading-relaxed">{tip.desc}</p>
                 </div>
               ))}
            </div>
            <div className="flex justify-center mt-10">
               <button onClick={() => setShowResults(false)} className="secondary-button flex items-center gap-2">
                 <ArrowRight className="w-4 h-4 rotate-180" /> Upload Different Version
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
