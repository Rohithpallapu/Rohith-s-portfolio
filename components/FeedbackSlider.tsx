
import React from 'react';
import { motion } from 'framer-motion';
import { FEEDBACKS } from '../constants';

const FeedbackSlider: React.FC = () => {
  const displayFeedbacks = [...FEEDBACKS, ...FEEDBACKS, ...FEEDBACKS];

  return (
    <section className="py-32 overflow-hidden bg-white border-y border-indigo-50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 flex justify-between items-end">
        <div className="space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 block">— TESTIMONIALS</span>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-gray-900">CREDIBILITY</h2>
        </div>
        <div className="hidden md:block">
           <div className="w-20 h-20 border-2 border-indigo-100 rounded-full flex items-center justify-center animate-spin-slow">
              <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
           </div>
        </div>
      </div>

      <div className="relative group">
        <motion.div
          animate={{
            x: [0, -2000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 50,
              ease: "linear",
            },
          }}
          className="flex gap-12 whitespace-nowrap"
          style={{ width: "fit-content" }}
        >
          {displayFeedbacks.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className={`w-[500px] flex-shrink-0 border border-indigo-50 p-12 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500 whitespace-normal ${idx % 2 === 0 ? 'bg-indigo-50/20' : 'bg-white'}`}
            >
              <span className="text-7xl font-serif text-indigo-100 absolute top-6 left-10">“</span>
              <p className="text-2xl font-bold leading-snug mb-12 tracking-tight text-gray-800 italic relative z-10">
                {item.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full flex items-center justify-center text-indigo-600 font-black">
                  {item.author.charAt(0)}
                </div>
                <div className="space-y-0.5">
                  <p className="font-black text-lg text-gray-900">{item.author}</p>
                  <p className="text-indigo-400 text-xs tracking-wide font-black uppercase">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default FeedbackSlider;
