
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-12 max-w-[1440px] mx-auto border-t border-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-black tracking-tighter">it's me ®</Link>
          <p className="max-w-xs text-gray-500 leading-relaxed">
            Pioneering digital experiences through code, creativity, and computational intelligence.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-300">Navigation</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:pl-2 transition-all duration-300">About Me</Link></li>
              <li><Link to="/projects" className="hover:pl-2 transition-all duration-300">Projects</Link></li>
              <li><Link to="/contact" className="hover:pl-2 transition-all duration-300">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-300">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services/web-dev" className="hover:pl-2 transition-all duration-300">Web Apps</Link></li>
              <li><Link to="/services/video-editing" className="hover:pl-2 transition-all duration-300">Video Editing</Link></li>
              <li><Link to="/services/ai-solutions" className="hover:pl-2 transition-all duration-300">AI Prompting</Link></li>
            </ul>
          </div>
          <div className="space-y-4 col-span-2 md:col-span-1">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-300">Socials</h4>
            <li><a href="https://www.linkedin.com/in/rohith-pallapu-5747463a3/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-black/60 transition-colors">LinkedIn <ArrowUpRight size={12} /></a></li>
            <li><a href="https://www.instagram.com/the_preneurship/?hl=en" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-black/60 transition-colors">Instagram <ArrowUpRight size={12} /></a></li>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-gray-50">
        <p className="text-gray-400 text-sm">Personal portfolio©2024</p>
        <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
          <Link to="/privacy-policy" className="hover:opacity-60 transition-opacity">Privacy</Link>
          <Link to="/terms-conditions" className="hover:opacity-60 transition-opacity">Terms</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
