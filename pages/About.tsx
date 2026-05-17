
import React from 'react';
import PageTransition from '../components/PageTransition';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <header className="mb-12 md:mb-24 space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 block">— ABOUT ME</span>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-tight md:leading-none">
            DRIVEN BY <br /> <span className="text-indigo-600">PERFORMANCE.</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-start">
          <div className="space-y-8 md:space-y-12">
            <p className="text-xl md:text-3xl font-bold leading-tight tracking-tight text-gray-800">
              I am Rohith, a Creative Tech Builder based on the intersection of design intuition and algorithmic efficiency.
            </p>
            <div className="space-y-6 md:space-y-8 text-gray-500 text-base md:text-lg leading-relaxed">
              <p>
                My philosophy is simple: build things that matter, and build them faster than anyone else without sacrificing an ounce of quality. I believe AI isn't just a tool; it's a co-pilot that allows human creativity to reach unprecedented scale.
              </p>
              <p>
                With over 1.5 years in the trenches of web development and motion design, I've developed a razor-sharp eye for minimal, high-end aesthetics that work for global brands and local innovators alike.
              </p>
            </div>
          </div>

          <div className="bg-indigo-50/50 backdrop-blur-sm border border-indigo-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 space-y-8 md:space-y-12">
            <h3 className="text-2xl md:text-3xl font-black italic text-indigo-900">Core Values</h3>
            <div className="space-y-6">
              {[
                { t: "Speed over everything", d: "Time is the most valuable currency in the digital age." },
                { t: "Precision Architecture", d: "Clean code and high-end design are non-negotiable." },
                { t: "AI Native", d: "Integrating LLMs and automation into every workflow." },
                { t: "Human Experience", d: "Technology should feel natural and effortless." },
              ].map((val, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="text-indigo-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg md:text-xl text-gray-900">{val.t}</h4>
                    <p className="text-gray-500 text-sm md:text-base">{val.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-20 md:mt-40 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-indigo-100 pt-12 md:pt-24">
           {[
            { label: "Location", val: "Global / Remote" },
            { label: "Experience", val: "3.5 Combined Years" },
            { label: "Vibe", val: "Minimal & Fast" },
            { label: "Current Stack", val: "AI-First Development" },
           ].map((item, i) => (
             <div key={i} className="space-y-1 md:space-y-2">
               <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-indigo-300">{item.label}</span>
               <p className="text-base md:text-xl font-bold text-gray-900">{item.val}</p>
             </div>
           ))}
        </section>
      </div>
    </PageTransition>
  );
};

export default About;
