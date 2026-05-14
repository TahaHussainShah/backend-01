export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: { url: string; publicId?: string; alt?: string }[];
  video?: { url: string; publicId?: string };
  featured: boolean;
  inStock: boolean;
  tags?: string[];
  rating?: number;
  reviewCount?: number;
  discountPercent?: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: string;
  productName: string;
  productImage?: string;
  price: number;
  quantity: number;
  size?: string;
  color?: { name: string; hex: string };
}

export interface Order {
  _id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    postalCode?: string;
    notes?: string;
  };
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  whatsappSent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: { city: string; address: string; postalCode?: string; isDefault: boolean }[];
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
}

export interface Settings {
  _id: string;
  key: string;
  whatsappNumber: string;
  heroVideo?: { url: string; publicId?: string };
  featuredVideo?: { url: string; publicId?: string };
  showcaseVideos?: { url: string; publicId?: string; title?: string }[];
  brandName: string;
  tagline: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: PaginationMeta;
}
