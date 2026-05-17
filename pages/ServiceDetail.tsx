
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { SERVICES } from '../constants';
import { ArrowLeft, CheckCircle2, ArrowUpRight } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = SERVICES.find((s) => s.id === serviceId);

  if (!service) return <Navigate to="/" />;

  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-600 transition-colors mb-12 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>

        <header className="mb-24 space-y-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 block">— SERVICE DETAILS</span>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none max-w-4xl text-gray-900">
            {service.title.split(' ').map((word, i) => (
              <span key={i} className={i % 2 !== 0 ? 'text-indigo-600' : ''}>{word} </span>
            ))}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-500 max-w-2xl font-medium leading-tight">
            {service.shortDesc}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 border-t border-indigo-100 pt-24">
          <div className="space-y-12">
            <h3 className="text-3xl font-black italic text-indigo-900">The Approach</h3>
            <p className="text-xl text-gray-500 leading-relaxed">
              {service.longDesc}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.features.map((feature, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <CheckCircle2 size={24} className="text-indigo-600 flex-shrink-0" />
                  <span className="font-bold text-lg text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="bg-indigo-50/50 border border-indigo-100 rounded-[3rem] p-12 space-y-8 shadow-xl shadow-indigo-500/5">
              <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400">Technology Stack</h4>
              <div className="flex flex-wrap gap-4">
                {service.tools.map((tool, i) => (
                  <span key={i} className="px-6 py-3 bg-white text-indigo-600 rounded-full font-bold text-sm shadow-sm border border-indigo-100">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-12 border border-indigo-100 rounded-[3rem] space-y-6 shadow-xl shadow-indigo-500/5 bg-white/50 backdrop-blur-sm">
              <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400">Need this done?</h4>
              <p className="text-xl font-bold text-gray-900">Standard turnaround for this service is usually 3-7 days.</p>
              <Link to="/contact" className="inline-flex items-center gap-3 font-black text-sm uppercase tracking-widest text-indigo-600 hover:pl-2 transition-all">
                Get Started Now <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>


      </div>
    </PageTransition>
  );
};

export default ServiceDetail;
