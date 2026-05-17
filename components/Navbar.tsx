
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'My Projects', path: '/projects', desc: 'Curated creative works.' },
    { name: 'About Me', path: '/about', desc: 'My story and process.' },
    { name: 'Contact me', path: '/contact', desc: 'Let\'s build something together.' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-lg shadow-indigo-500/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center relative">
        {/* Logo - Updated text to "It’s Me" exactly as per instructions */}
        <Link to="/" className="text-2xl font-black tracking-tighter hover:text-indigo-600 transition-colors">
          It’s Me <span className="text-xs align-top ml-1 text-indigo-500 opacity-60">®</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="group relative">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[13px] font-bold uppercase tracking-widest group-hover:text-indigo-600 transition-colors">
                  {link.name}
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-indigo-400" />
                </div>
                <span className="text-[10px] text-gray-400 mt-1 max-w-[150px] leading-tight group-hover:text-indigo-300 transition-colors">
                  {link.desc}
                </span>
              </div>
              {location.pathname === link.path && (
                <motion.div layoutId="nav-underline" className="absolute -bottom-2 left-0 w-full h-1 bg-indigo-600 rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-indigo-600 transition-transform active:scale-95"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu - Updated to a compact floating dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-full right-6 w-64 mt-4 bg-white rounded-2xl shadow-[0_20px_50px_rgba(79,70,229,0.15)] border border-indigo-50 p-3 md:hidden z-[60] origin-top-right overflow-hidden"
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="p-4 rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] font-black uppercase tracking-wider text-gray-900">{link.name}</span>
                    <span className="text-[10px] text-gray-400 leading-tight">{link.desc}</span>
                  </div>
                  <ArrowUpRight size={16} className="text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              ))}
              <div className="mt-2 pt-2 border-t border-indigo-50 px-4 pb-2">
                <p className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest">Navigation</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
