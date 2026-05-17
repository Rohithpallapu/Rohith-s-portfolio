
import React from 'react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Experience from '../components/Experience';
import FeedbackSlider from '../components/FeedbackSlider';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <PageTransition>
      <Hero />
      
      {/* Colorful Horizontal Text Marquee */}
      <div className="w-full bg-indigo-600 py-6 md:py-10 overflow-hidden mt-12 md:mt-20 rotate-[-1deg] shadow-2xl shadow-indigo-500/20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1,2,3,4,5].map(i => (
            <span key={i} className="text-white text-xl md:text-3xl font-black uppercase tracking-[0.2em] flex items-center gap-4 md:gap-8 px-4 md:px-8">
              AI-POWERED <span className="opacity-40">✧</span> APP ARCHITECTURE <span className="opacity-40">✧</span> PROMPT FLOWS <span className="opacity-40">✧</span> MOTION GRAPHICS <span className="opacity-40">✧</span> MODERN UI <span className="opacity-40">✧</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>

      <Services />
      <Experience />
      <FeedbackSlider />

      {/* Stats Counter with Color Accents */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-[1440px] mx-auto border-y border-indigo-50">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {[
            { val: "24+", label: "Projects Completed" },
            { val: "100%", label: "Satisfaction Rate" },
            { val: "03", label: "Core Specialties" },
            { val: "Global", label: "Client Base" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2 md:space-y-4">
              <span className="text-3xl md:text-5xl font-black tracking-tight text-indigo-900">{stat.val}</span>
              <p className="text-indigo-400 font-bold uppercase tracking-widest text-[8px] md:text-[10px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA with Vibrant Gradients */}
      <section className="py-24 md:py-40 px-6 md:px-12 text-center max-w-5xl mx-auto space-y-8 md:space-y-12">
        <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
          <span className="text-gray-100 block">READY TO</span>
          <span className="text-gradient uppercase">ASCEND?</span>
        </h2>
        <p className="text-base md:text-xl text-gray-500 max-w-2xl mx-auto px-4">
          No more standard builds. Let's create something that actually <span className="text-indigo-600 font-bold">moves the needle</span> for your business.
        </p>
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-3 md:gap-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 md:px-16 py-4 md:py-8 rounded-full font-black uppercase tracking-widest text-sm md:text-lg hover:scale-105 transition-all group shadow-2xl shadow-indigo-500/40"
        >
          START A PROJECT <ArrowRight size={24} className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
        </Link>
      </section>
    </PageTransition>
  );
};

export default Home;
