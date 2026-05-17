
import React from 'react';
import PageTransition from '../components/PageTransition';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <header className="mb-12 md:mb-24 space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 block">— WORK</span>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-tight md:leading-none">
            SELECTED <br /> PROJECTS
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="group relative space-y-4 md:space-y-6">
              <div className="overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] aspect-[16/10] bg-gray-100 border border-black/5">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" 
                />
              </div>
              <div className="flex justify-between items-end px-2 md:px-4">
                <div className="space-y-1">
                  <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-gray-400">
                    {project.category}
                  </span>
                  <h3 className="text-xl md:text-3xl font-bold">{project.title}</h3>
                </div>
                <button className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ArrowUpRight size={20} className="md:w-6 md:h-6" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 md:mt-32 text-center py-16 md:py-24 border-t border-gray-100">
           <p className="text-gray-400 italic mb-6 md:mb-8 text-sm md:text-base">Looking for something specific?</p>
           <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-12">I specialize in fast-turnaround, <br className="hidden md:block" /> high-end digital products.</h2>
           <button className="px-8 md:px-12 py-4 md:py-6 bg-indigo-600 text-white rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl shadow-indigo-500/10 text-xs md:text-sm">
              Start Your Project
           </button>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
