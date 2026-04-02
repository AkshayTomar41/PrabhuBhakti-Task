import React from 'react';
import Image from 'next/image';
import { SectionTitle } from './UI/SectionTitle';
import { WebinarData } from '@/types';

interface Props {
  data: WebinarData[];
}

export const Webinars: React.FC<Props> = ({ data }) => {
  return (
    <section id="webinars" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Upcoming Live Webinars" 
          subtitle="Join our experts for interactive sessions on predicting the future and finding spiritual balance."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {data.map((webinar) => (
            <div 
              key={webinar.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col group h-full"
            >
              <div className="relative h-48 w-full">
                <Image 
                  src={webinar.thumbnail} 
                  alt={webinar.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition duration-700" 
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white rounded-xl shadow-lg p-2 min-w-[70px] text-center border-orange-400 border border-dashed backdrop-blur-md">
                   <div className="text-[10px] opacity-80 uppercase font-black uppercase tracking-widest leading-none">MAY</div>
                   <div className="text-xl font-black leading-none mt-1">{webinar.date.split('-')[2]}</div>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 italic space-y-4">
                 <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-widest leading-none divide-x divide-gray-200">
                    <span className="flex items-center gap-1.5 pr-3">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {webinar.time}
                    </span>
                    <span className="flex items-center gap-1.5 pl-3">
                       {webinar.speaker}
                    </span>
                 </div>
                 <div className="flex flex-col flex-1 min-h-[50px] leading-snug">
                    <h3 className="not-italic text-lg font-bold text-gray-900 group-hover:text-orange-600 transition mb-6 line-clamp-2">
                      {webinar.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex flex-col not-italic">
                        <span className="text-xl font-black text-gray-900">₹{webinar.price}</span>
                      </div>
                      <button className="px-5 py-2 whitespace-nowrap bg-orange-50 text-orange-600 text-[11px] font-black uppercase tracking-widest rounded-full hover:bg-orange-600 hover:text-white border border-orange-100 transition active:scale-95">
                         Register Now
                      </button>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
