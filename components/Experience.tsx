
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center">
        <div className="flex flex-col items-center mb-16">
          <div className="w-3 h-3 bg-indigo-600 rounded-full mb-8 shadow-lg shadow-indigo-500/50"></div>
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6 uppercase">EXPERIENCE</h2>
          <p className="max-w-xl mx-auto text-gray-500 text-lg">
            Refining my craft across <span className="text-indigo-600 font-bold">multiple disciplines</span> to deliver world-class products.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6 text-left">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative bg-white border border-indigo-50 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-500"
            >
              <div className="flex items-start md:items-center gap-8 mb-6 md:mb-0">
                <span className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-indigo-600 text-white rounded-xl font-bold text-xl shadow-lg shadow-indigo-200">
                  {exp.id}
                </span>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {exp.title}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="text-xs uppercase tracking-widest font-bold text-indigo-400 group-hover:text-indigo-500 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 border border-indigo-50 rounded-full bg-indigo-50/30 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <span className="text-[10px] uppercase font-black tracking-widest opacity-60">Job Duration —</span>
                <span className="font-bold text-sm">{exp.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
