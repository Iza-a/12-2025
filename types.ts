export interface NavItem {
  label: string;
  href: string;
}

export interface Persona {
  id: string;
  title: string;
  description: string;
  image: string;
  items: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
}