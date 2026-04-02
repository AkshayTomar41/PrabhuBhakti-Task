import React from 'react';
import Image from 'next/image';
import { SectionTitle } from './UI/SectionTitle';
import { EbookData } from '@/types';

interface Props {
  data: EbookData[];
}

export const Ebooks: React.FC<Props> = ({ data }) => {
  return (
    <section id="ebooks" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Featured Ebooks" 
          subtitle="Deepen your knowledge with our collection of digital books written by experts."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {data.map((ebook, index) => (
            <div 
              key={ebook.id} 
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col h-full"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image 
                  src={ebook.thumbnail} 
                  alt={ebook.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
                  className="object-cover group-hover:scale-105 transition" 
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">{ebook.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{ebook.author}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xl font-black text-orange-600">₹{ebook.price}</span>
                  <button className="p-2 border-2 border-orange-100 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition-colors active:scale-95 group/btn flex items-center justify-center">
                    <svg className="w-5 h-5 group-hover/btn:scale-110 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
