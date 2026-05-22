export type ProductColor = {
  name: string;
  value: string;
  hex: string;
};

export type ProductReview = {
  name: string;
  role: string;
  rating: number;
  avatar: string;
  quote: string;
};

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductColor[];
  capacities: string[];
  badges: string[];
  features: string[];
  specs: { label: string; value: string }[];
  shipping: string[];
  faq: { question: string; answer: string }[];
  reviews: ProductReview[];
  lifestyle: string;
};

export type CartItem = {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  price: number;
  compareAtPrice: number;
  color: string;
  capacity: string;
  quantity: number;
};
