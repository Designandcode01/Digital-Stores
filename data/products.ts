// data/products.ts
import { Product } from '@/types';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Complete Web Development Bootcamp",
    description: "Master full-stack web development with this comprehensive course. Learn React, Node.js, Next.js, and modern web technologies. Includes 50+ hours of video content, source code, and lifetime access.",
    price: 14999,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500",
    category: "Education",
    fileSize: "12.5 GB",
    downloads: 1234
  },
  {
    id: 2,
    name: "Professional UI/UX Design Masterclass",
    description: "Learn UI/UX design from industry experts. Master Figma, Adobe XD, and design principles. Create stunning interfaces and user experiences.",
    price: 9999,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
    category: "Design",
    fileSize: "8.2 GB",
    downloads: 3456
  },
  {
    id: 3,
    name: "Python Data Science Bundle",
    description: "Complete data science package with Python. Learn Pandas, NumPy, Matplotlib, Scikit-learn, and Machine Learning. Includes real-world projects.",
    price: 12499,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
    category: "Data Science",
    fileSize: "15.8 GB",
    downloads: 2345
  },
  {
    id: 4,
    name: "Mobile App Development with React Native",
    description: "Build cross-platform mobile apps with React Native. Learn to publish on iOS and Android stores. Includes 30+ projects and source code.",
    price: 17999,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500",
    category: "Mobile",
    fileSize: "10.3 GB",
    downloads: 987
  },
  {
    id: 5,
    name: "Digital Marketing Mastery Kit",
    description: "Complete digital marketing course covering SEO, Social Media, Email Marketing, Google Ads, and Analytics. Templates and tools included.",
    price: 7999,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    category: "Marketing",
    fileSize: "6.7 GB",
    downloads: 4567
  },
  {
    id: 6,
    name: "Cloud Computing & DevOps Bootcamp",
    description: "Learn AWS, Docker, Kubernetes, Jenkins, and CI/CD pipelines. Prepare for cloud certifications with hands-on projects.",
    price: 19999,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500",
    category: "Cloud",
    fileSize: "18.9 GB",
    downloads: 876
  }
];