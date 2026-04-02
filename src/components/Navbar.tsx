'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center p-1">
            <svg className="w-8 h-8 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9.004 9.004 0 008.713-6.745c.094-.317.077-.66-.027-.96a2.461 2.461 0 01-.164-.764c0-.112.01-.222.03-.329a6.733 6.733 0 00-1.58-5.51l-.111-.11a6.733 6.733 0 00-6.6-1.581c-.107.03-.217.04-.329.04a2.461 2.461 0 01-.764-.164.96.96 0 00-.96-.027A9.004 9.004 0 003 12c0 4.97 4.03 9 9 9z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">PrabhuBhakti</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#courses" className="text-gray-600 hover:text-sky-500 transition font-medium">Courses</Link>
          <Link href="#ebooks" className="text-gray-600 hover:text-sky-500 transition font-medium">Ebooks</Link>
          <Link href="#webinars" className="text-gray-600 hover:text-sky-500 transition font-medium">Webinars</Link>
          <Link href="#about" className="text-gray-600 hover:text-sky-500 transition font-medium">About</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex relative p-2 text-gray-600 hover:text-sky-500 transition">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center -mr-1 -mt-1">0</span>
          </button>
          <button className="px-6 py-2 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition">Sign In</button>
        </div>
      </div>
    </nav>
  );
};
