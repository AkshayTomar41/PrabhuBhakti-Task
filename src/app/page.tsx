import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Ebooks } from '@/components/Ebooks';
import { Courses } from '@/components/Courses';
import { Webinars } from '@/components/Webinars';
import { About } from '@/components/About';
import { Testimonials } from '@/components/Testimonials';
import { Footer } from '@/components/Footer';
import { fetchData } from '@/lib/api';
import { Skeleton } from '@/components/UI/Skeleton';
import { ErrorFallback } from '@/components/UI/ErrorFallback';
import { EmptyState } from '@/components/UI/EmptyState';

// Section Wrappers with Fetching & Error Handling
async function HeroSection() {
  try {
    const data = await fetchData<any>('hero');
    if (!data) return <EmptyState message="Hero content not found." />;
    return <Hero data={data} />;
  } catch (error) {
    return <section className="py-20 container mx-auto px-6"><ErrorFallback message="Failed to load hero section." /></section>;
  }
}

async function EbooksSection() {
  try {
    const data = await fetchData<any[]>('ebooks');
    if (!data || data.length === 0) return <section id="ebooks" className="py-24 bg-white container mx-auto px-6"><EmptyState message="No ebooks available right now." /></section>;
    return <Ebooks data={data} />;
  } catch (error) {
    return <section id="ebooks" className="py-24 bg-white container mx-auto px-6"><ErrorFallback message="Failed to load ebooks." /></section>;
  }
}

async function CoursesSection() {
  try {
    const data = await fetchData<any[]>('courses');
    if (!data || data.length === 0) return <section id="courses" className="py-24 bg-gray-50/50 container mx-auto px-6"><EmptyState message="No courses available right now." /></section>;
    return <Courses data={data} />;
  } catch (error) {
    return <section id="courses" className="py-24 bg-gray-50/50 container mx-auto px-6"><ErrorFallback message="Failed to load courses." /></section>;
  }
}

async function WebinarsSection() {
  try {
    const data = await fetchData<any[]>('webinars');
    if (!data || data.length === 0) return <section id="webinars" className="py-24 bg-white container mx-auto px-6"><EmptyState message="No upcoming webinars found." /></section>;
    return <Webinars data={data} />;
  } catch (error) {
    return <section id="webinars" className="py-24 bg-white container mx-auto px-6"><ErrorFallback message="Failed to load webinars." /></section>;
  }
}

async function AboutSection() {
  try {
    const data = await fetchData<any>('about');
    if (!data) return <section id="about" className="py-24 bg-sky-50/30 container mx-auto px-6"><EmptyState message="About information is missing." /></section>;
    return <About data={data} />;
  } catch (error) {
    return <section id="about" className="py-24 bg-sky-50/30 container mx-auto px-6"><ErrorFallback message="Failed to load about section." /></section>;
  }
}

async function TestimonialsSection() {
  try {
    const data = await fetchData<any[]>('testimonials');
    if (!data || data.length === 0) return <section className="py-24 bg-white container mx-auto px-6"><EmptyState message="No testimonials yet." /></section>;
    return <Testimonials data={data} />;
  } catch (error) {
    return <section className="py-24 bg-white container mx-auto px-6"><ErrorFallback message="Failed to load testimonials." /></section>;
  }
}

async function FooterSection() {
  try {
    const data = await fetchData<any>('footer');
    if (!data) return <div className="bg-gray-950 text-white p-12 text-center">Footer data missing</div>;
    return <Footer data={data} />;
  } catch (error) {
    return <div className="bg-gray-950 text-white p-12 text-center">Failed to load footer</div>;
  }
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <Suspense fallback={<div className="container mx-auto px-6 pt-32 pb-20"><Skeleton type="hero" /></div>}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<div className="container mx-auto px-6 py-24"><Skeleton className="h-[200px] w-1/2 mb-12" /><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /></div></div>}>
        <EbooksSection />
      </Suspense>

      <Suspense fallback={<div className="container mx-auto px-6 py-24 bg-gray-50/50"><Skeleton className="h-[200px] w-1/2 mb-12" /><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /></div></div>}>
        <CoursesSection />
      </Suspense>

      <Suspense fallback={<div className="container mx-auto px-6 py-24"><Skeleton className="h-[200px] w-1/2 mb-12" /><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /><Skeleton type="card" /></div></div>}>
        <WebinarsSection />
      </Suspense>

      <Suspense fallback={<div className="container mx-auto px-6 py-24 bg-sky-50/30 text-center"><Skeleton className="h-10 w-1/3 mx-auto mb-8" /><Skeleton className="h-20 w-3/4 mx-auto mb-12" /><div className="grid grid-cols-3 gap-12"><Skeleton className="h-40 rounded-3xl" /><Skeleton className="h-40 rounded-3xl" /><Skeleton className="h-40 rounded-3xl" /></div></div>}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<div className="container mx-auto px-6 py-24"><Skeleton className="h-[200px] w-1/2 mb-12" /><div className="grid grid-cols-1 md:grid-cols-4 gap-8"><Skeleton className="h-60 rounded-3xl" /><Skeleton className="h-60 rounded-3xl" /><Skeleton className="h-60 rounded-3xl" /><Skeleton className="h-60 rounded-3xl" /></div></div>}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<div className="bg-gray-950 h-80 animate-pulse" />}>
        <FooterSection />
      </Suspense>
    </main>
  );
}
