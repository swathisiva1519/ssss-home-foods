import React from 'react';
import { Star, User, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export function ReviewsSection({ productId }: { productId: number }) {
  const [reviews, setReviews] = React.useState<Review[]>([
    { id: 1, userName: "Sita Lakshmi", rating: 5, comment: "The Avakay pickle is exactly like how my grandmother used to make. Perfect spice and crunch!", date: "2 days ago" },
    { id: 2, userName: "Arjun Reddy", rating: 4, comment: "Very fresh gavvalu. A bit sweet for my taste but the quality is top-notch.", date: "1 week ago" }
  ]);

  const [newComment, setNewComment] = React.useState('');
  const [newRating, setNewRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0 || !newComment.trim()) return;

    const review: Review = {
      id: Date.now(),
      userName: "Guest User",
      rating: newRating,
      comment: newComment,
      date: "Just now"
    };

    setReviews([review, ...reviews]);
    setNewComment('');
    setNewRating(0);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="mt-32 border-t-4 border-[#331004]/10 pt-32">
      <div className="grid lg:grid-cols-3 gap-20">
        {/* Summary & Stats */}
        <div className="space-y-12">
          <div>
            <h3 className="text-5xl font-black text-[#331004] mb-8 uppercase tracking-tighter">Customer<br/>Reviews</h3>
            <div className="flex items-center gap-6 mb-4">
              <span className="text-8xl font-black text-[#331004] leading-none">4.8</span>
              <div>
                <div className="flex gap-1 text-[#FFC300] mb-2">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
                </div>
                <p className="text-sm font-black text-[#331004]/40 uppercase tracking-widest">Based on 124 reviews</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map(star => (
              <div key={star} className="flex items-center gap-6">
                <span className="text-sm font-black w-4 text-[#331004]">{star}</span>
                <div className="flex-1 h-3 bg-white rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-primary-orange shadow-lg" 
                    style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '2%' }} 
                  />
                </div>
                <span className="text-xs font-black text-[#331004]/40 w-8">{star === 5 ? '88' : star === 4 ? '12' : '1'}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#331004] p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
             <p className="text-sm font-black uppercase tracking-[0.2em] mb-4 text-[#FFC300]">Join the community</p>
             <p className="text-lg font-medium opacity-80 leading-relaxed italic">"Our customers love the authentic flavors that remind them of their roots."</p>
          </div>
        </div>

        {/* Form & List */}
        <div className="lg:col-span-2 space-y-20">
          {/* Post Review Form */}
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#331004]/5 relative">
            <h4 className="text-2xl font-black text-[#331004] mb-8 uppercase tracking-tight">Leave a Review</h4>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex gap-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setNewRating(star)}
                    className="transition-all transform active:scale-90 hover:scale-110"
                  >
                    <Star 
                      className={cn(
                        "w-10 h-10",
                        star <= (hoverRating || newRating) ? "text-[#FFC300] fill-current drop-shadow-md" : "text-[#331004]/10"
                      )} 
                    />
                  </button>
                ))}
              </div>
              <div className="relative">
                <textarea 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your experience with this flavor..."
                  className="w-full bg-[#FAF3E0]/30 border-4 border-[#331004]/5 rounded-3xl p-6 text-lg font-medium text-[#331004] focus:outline-none focus:border-[#FFC300] transition-all min-h-[150px] placeholder:text-[#331004]/20"
                />
                <MessageCircle className="absolute right-6 top-6 w-8 h-8 text-[#331004]/5" />
              </div>
              <button 
                type="submit" 
                disabled={newRating === 0 || !newComment.trim()}
                className="w-full sm:w-auto bg-[#331004] text-white flex items-center justify-center gap-4 py-5 px-16 rounded-2xl font-black text-lg uppercase tracking-[0.2em] hover:bg-primary-orange transition-all shadow-2xl disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                {submitted ? <CheckCircle2 className="w-6 h-6" /> : <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                {submitted ? "Submitted" : "Post Review"}
              </button>
            </form>
          </div>

          {/* List */}
          <div className="space-y-8">
            <h4 className="text-xl font-black text-[#331004]/40 uppercase tracking-[0.3em] pl-4">Verified Feedback</h4>
            <AnimatePresence>
              {reviews.map((review) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-[#331004]/5 relative group"
                >
                  <div className="flex gap-8">
                    <div className="w-20 h-20 rounded-[1.5rem] bg-[#FFC300]/10 flex items-center justify-center shrink-0 border-2 border-[#FFC300] shadow-md group-hover:scale-105 transition-transform">
                      <User className="w-10 h-10 text-[#331004]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                        <h5 className="text-xl font-black text-[#331004] uppercase tracking-tight">{review.userName}</h5>
                        <div className="flex items-center gap-3">
                           <div className="flex gap-0.5 text-[#FFC300]">
                            {[1, 2, 3, 4, 5].map(i => (
                              <Star key={i} className={cn("w-4 h-4 fill-current", i > review.rating && "text-[#331004]/10 fill-transparent")} />
                            ))}
                          </div>
                          <span className="text-[10px] font-black text-[#331004]/30 uppercase tracking-[0.2em]">{review.date}</span>
                        </div>
                      </div>
                      <p className="text-lg lg:text-xl text-[#331004]/70 leading-relaxed font-serif italic border-l-4 border-[#FFC300] pl-6 py-1">"{review.comment}"</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
