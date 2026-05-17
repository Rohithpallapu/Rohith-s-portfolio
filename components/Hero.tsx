
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroImage from '../assets/hero-image.png';
import CvImage from '../assets/cv.jpg';

const SKILLS = ['Vibe Coding', 'Video Editor', 'Prompt Engineer'];

const Hero: React.FC = () => {
  const [skillIndex, setSkillIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % SKILLS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-12 md:pt-24 flex flex-col md:flex-row items-center gap-12 md:gap-0 overflow-hidden">
      {/* Mesh Background Blur */}
      <div className="absolute top-20 right-0 -z-10 opacity-20 pointer-events-none blur-[120px]">
        <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-indigo-500 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute -top-20 left-0 -z-10 opacity-10 pointer-events-none blur-[120px]">
        <div className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-blue-400 rounded-full"></div>
      </div>

      {/* Content Left */}
      <div className="w-full md:w-1/2 space-y-8 z-10 relative">
        {/* Repositioned Sparkles icon: between text and image, vertically centered to text content */}
        <div className="absolute top-1/2 -right-2 md:-right-6 -translate-y-1/2 z-30 pointer-events-none">
          <Sparkles className="text-blue-500 w-8 h-8 md:w-10 md:h-10 opacity-40 animate-bounce" />
        </div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 text-base md:text-lg"
        >
          <span className="text-2xl md:text-3xl">👋</span>
          <span className="font-bold text-indigo-600">Hello!</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] md:leading-[0.9] flex flex-col">
            <span className="text-gray-900">I'm</span>
            <span className="relative inline-block mt-2 text-indigo-900">
              Rohith
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-xl md:text-3xl font-bold text-gray-500">Creative Tech Builder</h2>
          <div className="h-8 md:h-10 overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.p
                key={skillIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="text-lg md:text-2xl font-extrabold text-gradient italic"
              >
                {SKILLS[skillIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-md text-gray-600 leading-relaxed text-base md:text-lg"
        >
          I'm Rohith, a high-end creative technologist building fast, thinking sharp. Bridging the gap between design and AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap items-center gap-4 md:gap-6"
        >
          <Link to="/contact" className="px-8 md:px-10 py-4 md:py-5 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-200 text-sm md:text-base text-center">
            Let's Talk
          </Link>
          <button className="flex items-center gap-2 px-6 md:px-8 py-4 md:py-5 border border-indigo-100 bg-white rounded-full font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-all group shadow-sm text-sm md:text-base">
            <a href={CvImage} download="Rohith_CV.jpg" className="flex items-center gap-2 w-full h-full">
              Download Cv <Download size={18} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </button>
        </motion.div>
      </div>

      {/* Image Right - Small circular container centered in column */}
      <div className="w-full md:w-1/2 relative flex justify-center items-center mt-12 md:mt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative group flex justify-center items-center"
        >
          {/* Visual accents around the photo */}
          <div className="absolute -inset-4 border border-indigo-200 rounded-full rotate-3 group-hover:rotate-0 transition-transform duration-700 opacity-30 md:opacity-60"></div>
          <div className="absolute -inset-8 border border-blue-100 rounded-full -rotate-3 group-hover:rotate-0 transition-transform duration-700 delay-100 opacity-20 md:opacity-40"></div>

          <div className="relative z-10 w-[240px] sm:w-[280px] md:w-[320px] aspect-square overflow-hidden rounded-full shadow-2xl bg-white/50 backdrop-blur-sm border-4 border-white/50">
            <img
              src={HeroImage}
              alt="Rohith - Creative Designer"
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 scale-105"
            />
          </div>

          <div className="absolute -bottom-2 -left-4 md:bottom-4 md:-left-8 bg-white/90 backdrop-blur-xl p-3 md:p-4 rounded-xl shadow-xl z-20 border border-white/50">
            <p className="text-xl md:text-2xl font-black italic text-indigo-600 uppercase tracking-tighter">hey</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
