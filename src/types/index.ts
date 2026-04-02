export interface HeroData {
  title: string;
  subtitle: string;
  cta: {
    label: string;
    link: string;
  };
  image: string;
}

export interface EbookData {
  id: string;
  title: string;
  author: string;
  price: number;
  thumbnail: string;
}

export interface CourseData {
  id: string;
  title: string;
  instructor: string;
  price: number;
  duration: string;
  level: string;
  thumbnail: string;
}

export interface WebinarData {
  id: string;
  title: string;
  speaker: string;
  date: string;
  time: string;
  price: number;
  thumbnail: string;
}

export interface AboutData {
  title: string;
  description: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export interface TestimonialData {
  id: string;
  name: string;
  feedback: string;
  rating: number;
}

export interface FooterData {
  logo: string;
  links: { label: string; href: string }[];
  socials: { platform: string; url: string }[];
  copyright: string;
}
