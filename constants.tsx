
import { ServiceCategory, Testimonial, BlogPost } from './types';

export const BUSINESS_INFO = {
  name: "Dream Beauty Saloon",
  tagline: "More than just a look its a style",
  whatsapp: "+27699221591",
  phone: "+27 69 922 1591",
  email: "ezinagezi8@gmail.com",
  location: "Sunnyside, Pretoria, South Africa, 002",
  tiktok: "@divashazy2"
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: "How to Maintain Your Braids for 8 Weeks",
    excerpt: "Professional secrets to keeping your box braids fresh and your scalp healthy during the Pretoria heat.",
    date: "May 15, 2024",
    imageUrl: "https://plus.unsplash.com/premium_photo-1694618624745-8137ebd10fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QnJhaWRpbmclMjBTZXJ2aWNlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Care Tips"
  },
  {
    id: '2',
    title: "Trending: The Rise of Knotless Braids",
    excerpt: "Why everyone in Sunnyside is switching to knotless this season. Tension-free and totally chic.",
    date: "June 2, 2024",
    imageUrl: "https://plus.unsplash.com/premium_photo-1694618624196-24a13728330e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
    category: "Trends"
  },
  {
    id: '3',
    title: "Bridal Beauty Checklist",
    excerpt: "Everything you need to know before your wedding day glam session at Dream Beauty.",
    date: "June 10, 2024",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    category: "Special Events"
  }
];

export const SERVICES: ServiceCategory[] = [
  {
    title: "Braiding Services",
    imageUrl: "https://plus.unsplash.com/premium_photo-1694618624745-8137ebd10fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QnJhaWRpbmclMjBTZXJ2aWNlc3xlbnwwfHwwfHx8MA%3D%3D",
    items: [
      { 
        id: 'b1', 
        name: "Box Braids (Small)", 
        price: "R400-R600", 
        duration: "6-8 hrs",
        description: "Our signature small box braids offer maximum versatility and longevity. Each braid is meticulously sectioned for a clean, uniform look that lasts up to 8 weeks. Perfect for students and professionals looking for a low-maintenance style."
      },
      { 
        id: 'b2', 
        name: "Knotless Braids (Medium)", 
        price: "R400-R550", 
        duration: "4-6 hrs",
        description: "Knotless braids are the ultimate tension-free style. Unlike traditional braids, they start with your natural hair and gradually incorporate extensions, resulting in a flat, natural finish that's gentle on your scalp."
      },
      { 
        id: 'b3', 
        name: "Cornrows (Creative)", 
        price: "R150-R300", 
        duration: "2-3 hrs",
        description: "Express your personality with our artistic cornrow designs. From classic straight-backs to intricate geometric patterns, our stylists specialize in creative parting and precision braiding."
      }
    ]
  },
  {
    title: "Weaves & Wigs",
    imageUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
    items: [
      { id: 'w1', name: "Standard Sew-in", price: "R200-R400", duration: "2-3 hrs" },
      { id: 'w2', name: "Frontal Install", price: "R400-R600", duration: "3 hrs" }
    ]
  },
  {
    title: "Nail Art",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800",
    items: [
      { id: 'n1', name: "Acrylic Full Set", price: "R180-R250" },
      { id: 'n2', name: "Gel Polish", price: "R120-R150" }
    ]
  },
  {
    title: "Professional Makeup",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    items: [
      { id: 'm1', name: "Natural Day Makeup", price: "R200-R350" },
      { id: 'm2', name: "Full Glam Makeup", price: "R350-R500" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: "Thandi M.",
    location: "Pretoria Student",
    text: "Dream Beauty gave me the confidence I needed for my graduation! The braids were PERFECT and lasted 6 weeks. Worth every cent!",
    rating: 5
  },
  {
    id: 't2',
    name: "Naledi K.",
    location: "Sunnyside",
    text: "I've been to many salons but this is now my HOME. The vibe, the quality, the prices - everything is on point! 🔥",
    rating: 5
  },
  {
    id: 't3',
    name: "Precious T.",
    location: "Arcadia",
    text: "Booked on WhatsApp at 9pm for next morning. They made space for me and I looked AMAZING for my interview. Thank you!",
    rating: 5
  }
];
