import React from 'react';
import Image from 'next/image';
import { SectionTitle } from './UI/SectionTitle';
import { CourseData } from '@/types';

interface Props {
  data: CourseData[];
}

export const Courses: React.FC<Props> = ({ data }) => {
  return (
    <section id="courses" className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Premium Courses" 
          subtitle="Master astrology, numerology, and life sciences with structured learning programs."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {data.map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 border border-gray-100 flex flex-col group h-full"
            >
              <div className="relative h-56 w-full group-hover:after:bg-black/20 group-transition">
                <Image 
                  src={course.thumbnail} 
                  alt={course.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition duration-700" 
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-white/95 text-gray-900 text-xs font-bold rounded-full shadow-sm backdrop-blur">
                    {course.level}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 divide-y divide-gray-100 italic space-y-4">
                 <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1 font-medium text-gray-700 not-italic">
                      By {course.instructor}
                    </span>
                 </div>
                 <div className="pt-4 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 group-hover:text-orange-600 transition min-h-[50px] leading-snug">
                      {course.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none">Price</span>
                        <span className="text-2xl font-black text-gray-900 tracking-tight">₹{course.price}</span>
                      </div>
                      <button className="px-6 py-2 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-orange-600 transition active:scale-95 shadow-lg shadow-gray-200">
                         Enroll Now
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
