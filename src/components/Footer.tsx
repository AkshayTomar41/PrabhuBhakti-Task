import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FooterData } from '@/types';

interface Props {
  data: FooterData;
}

export const Footer: React.FC<Props> = ({ data }) => {
  return (
    <footer className="bg-gray-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent opacity-20"></div>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center p-2 group-hover:rotate-12 transition transform shadow-xl shadow-white/5">
                <Image src={data.logo} alt="Logo" width={40} height={40} className="w-full h-auto" />
              </div>
              <span className="text-2xl font-black tracking-tighter">PrabhuBhakti</span>
            </Link>
            <p className="text-gray-400 font-medium leading-relaxed max-w-sm italic">
                “Bridging the gap between ancient Vedic wisdom and modern digital horizons. Your spiritual journey starts here.”
            </p>
            <div className="flex items-center gap-4">
              {data.socials.map((social) => (
                <Link 
                  key={social.platform} 
                  href={social.url} 
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-gray-900 transition-colors group"
                >
                  <span className="sr-only">{social.platform}</span>
                  <div className="w-5 h-5 opacity-70 group-hover:opacity-100 flex items-center justify-center font-black text-xs">
                    {social.platform[0]}
                  </div>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-gray-500">Explore</h4>
            <ul className="space-y-4">
              {data.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition font-bold block">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
             <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-gray-500">Contact Us</h4>
             <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-orange-600 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <span className="text-gray-400 font-bold leading-tight pt-1 italic">Varanasi, Uttar Pradesh, India - 221001</span>
                </li>
                 <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-orange-600 shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <span className="text-gray-400 font-bold italic">support@prabhubhakti.com</span>
                </li>
             </ul>
          </div>

          <div>
             <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-gray-500">Newsletter</h4>
             <p className="text-gray-400 text-sm mb-6 font-medium italic">Join our community of over 50,000+ members.</p>
             <div className="p-1.5 bg-gray-900 rounded-2xl flex border border-gray-800 focus-within:border-orange-600 transition">
                <input placeholder="Your email..." className="bg-transparent border-none focus:ring-0 px-4 py-2 w-full text-white placeholder-gray-600 font-bold" />
                <button className="bg-orange-600 px-6 py-2 rounded-xl font-black text-sm hover:bg-orange-700 transition active:scale-95">Subscribe</button>
             </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-sm font-black italic tracking-widest">{data.copyright}</p>
          <div className="flex gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-gray-700">
             <Link href="/privacy" className="hover:text-orange-600 transition">Privacy Policy</Link>
             <Link href="/terms" className="hover:text-orange-600 transition">Terms & Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
