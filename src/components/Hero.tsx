import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroData } from '@/types';

interface Props {
  data: HeroData;
}

export const Hero: React.FC<Props> = ({ data }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-white to-sky-50">
      <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        <div className="order-2 md:order-1 space-y-8 animate-fade-in-left">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
            {data.title}
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-lg">
            {data.subtitle}
          </p>
          <div>
            <Link href={data.cta.link} className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 text-white rounded-full text-lg font-semibold hover:bg-orange-700 transition transform hover:scale-105 shadow-lg shadow-orange-600/20 active:scale-95">
              {data.label || data.cta.label}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2 relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl animate-fade-in-right">
          <Image 
            src={data.image} 
            alt={data.title} 
            fill 
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};
