export interface MenuItem {
  name: string;
  price: number;
  description?: string;
  image?: string;
  popular?: boolean;
}

export interface MenuCategory {
  title: string;
  description?: string;
  items: MenuItem[];
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number; // 1-5
  title: string;
  content: string;
  helpfulCount: number;
}

export interface BusinessInfo {
  name: string;
  address: string;
  cityStateZip: string;
  phone: string;
  yearsInBusiness: number;
  status: string;
  website: string;
}