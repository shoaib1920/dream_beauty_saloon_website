
export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration?: string;
  description?: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
  category: string;
}
