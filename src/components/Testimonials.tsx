import React from 'react';
import { SectionTitle } from './UI/SectionTitle';
import { TestimonialData } from '@/types';

interface Props {
  data: TestimonialData[];
}

export const Testimonials: React.FC<Props> = ({ data }) => {
  return (
    <section className="py-24 bg-white/50 border-y border-gray-100">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="What Our Students Say" 
          subtitle="Real success stories and experiences from our community of learners."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {data.map((test) => (
            <div 
              key={test.id} 
              className="bg-sky-50 px-8 py-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-300 border border-sky-100 flex flex-col group h-full justify-between"
            >
              <div className="relative italic space-y-6">
                <div className="text-4xl text-orange-600 flex gap-1 items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < test.rating ? 'fill-orange-400' : 'fill-gray-300'} stroke-none`} viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <svg className="w-10 h-10 text-orange-600/10 absolute -top-8 -right-2 rotate-12" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M14.017 21L14.017 18C14.017 16.899 14.914 16 16.017 16H19.017V14H17.017C14.256 14 12.017 11.761 12.017 9V5C12.017 2.239 14.256 0 17.017 0H21.017V9L18.017 9C18.017 10.101 18.914 11 20.017 11H22.017V21H14.017ZM0.017 21L0.017 18C0.017 16.899 0.914 16 2.017 16H5.017V14H3.017C0.256 14 -1.983 11.761 -1.983 9V5C-1.983 2.239 0.256 0 3.017 0H7.017V9L4.017 9C4.017 10.101 4.914 11 6.017 11H8.017V21H0.017Z" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium text-lg leading-relaxed line-clamp-4">
                  "{test.feedback}"
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-600/10 rounded-full flex items-center justify-center font-black text-orange-600 text-lg uppercase shadow-inner">
                  {test.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex flex-col">
                  <h4 className="font-black text-gray-900 leading-none">{test.name}</h4>
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest mt-1">Verified Student</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
