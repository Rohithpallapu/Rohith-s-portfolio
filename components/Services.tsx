
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { SERVICES } from '../constants';
import { ArrowRight, Monitor, Play, Cpu } from 'lucide-react';

const ServiceIcon = ({ id }: { id: string }) => {
  switch (id) {
    case 'web-dev': return <Monitor size={32} className="text-indigo-600" />;
    case 'video-editing': return <Play size={32} className="text-blue-600" />;
    case 'ai-solutions': return <Cpu size={32} className="text-emerald-600" />;
    default: return null;
  }
};

const Services: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-32 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
        <div className="space-y-4 max-w-xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 block">— MY SERVICES ?</span>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-gray-900 uppercase">WHAT I'M <br /><span className="text-indigo-600">OFFERING</span></h2>
        </div>
        <p className="max-w-md text-gray-500 text-lg leading-relaxed">
          Delivering high-performance solutions across multiple digital domains using <span className="text-indigo-600 font-bold">AI orchestration</span> and precision design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            onClick={() => navigate(`/services/${service.id}`)}
            className="group relative cursor-pointer border border-indigo-100 bg-white rounded-[2.5rem] p-10 flex flex-col justify-between aspect-[4/5] hover:bg-indigo-600 transition-all duration-500 shadow-xl shadow-indigo-500/5 hover:shadow-indigo-500/30"
          >
            <div className="space-y-8 z-10">
              <div className="p-5 rounded-2xl bg-indigo-50 w-fit group-hover:bg-white/20 transition-colors">
                <ServiceIcon id={service.id} />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-gray-500 group-hover:text-indigo-100 transition-colors leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>
            </div>

            <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest group-hover:text-white transition-colors mt-8 z-10">
              READ MORE <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 rounded-[2.5rem] transition-opacity duration-500"></div>

            {/* Background Number */}
            <span className="absolute top-10 right-10 text-8xl font-black opacity-[0.03] group-hover:opacity-[0.1] group-hover:text-white transition-all select-none pointer-events-none z-0">
              0{idx + 1}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
