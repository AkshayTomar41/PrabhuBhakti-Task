import React from 'react';
import { SectionTitle } from './UI/SectionTitle';
import { AboutData } from '@/types';

interface Props {
  data: AboutData;
}

export const About: React.FC<Props> = ({ data }) => {
  return (
    <section id="about" className="py-24 bg-sky-50/30">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8">{data.title}</h2>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-20 leading-relaxed font-medium">
          {data.description}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {data.stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-sky-900/5 flex flex-col items-center group hover:bg-orange-600 transition-colors duration-500 border border-sky-100/50"
            >
              <div className="text-5xl font-black text-orange-600 mb-4 group-hover:text-white transition">
                {stat.value}
              </div>
              <div className="text-sm font-black text-gray-400 uppercase tracking-widest group-hover:text-orange-50 transition">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
