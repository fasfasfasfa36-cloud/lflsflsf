import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ChatMessage {
  text: string;
  time: string;
  isMe: boolean;
}

export interface Chat {
  id: number;
  name: string;
  text: string;
  time: string;
  unread: number;
  item: string;
  messages: ChatMessage[];
}

export type Screen = 
  | 'home' 
  | 'registration' 
  | 'login' 
  | 'profile' 
  | 'favorites' 
  | 'ad_details' 
  | 'settings' 
  | 'chats' 
  | 'premium' 
  | 'payment_method'
  | 'payment' 
  | 'payment_success' 
  | 'add_ad' 
  | 'my_ads' 
  | 'all_ads'
  | 'urgent_ads' 
  | 'seller_profile'
  | 'password_recovery'
  | 'referral'
  | 'support'
  | 'admin_panel';

export interface Ad {
  id: string;
  title: string;
  price: number;
  location: string;
  category: string;
  views: number;
  favorites: number;
  image: string;
  createdAt: number;
  isUrgent?: boolean;
  isTop?: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  text: string;
  date: string;
}

export type UserRole = 'user' | 'admin' | 'support';

export interface UserProfile {
  name: string;
  username: string;
  avatar: string;
  phone: string;
  email: string;
  location: string;
  role?: UserRole;
  rating?: number;
  reviewsCount?: number;
  reviews?: Review[];
  stats?: {
    views: number;
    favorites: number;
    activeAds: number;
  };
}

export interface RegisteredUser extends UserProfile {
  password: string;
}

export const MOCK_ADS: Ad[] = [
  {
    id: '1',
    title: 'iPhone 14 Pro Max 256GB',
    price: 85000,
    location: 'Заволжский',
    category: 'Электроника',
    views: 124,
    favorites: 12,
    image: 'https://picsum.photos/seed/iphone/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    isUrgent: true
  },
  {
    id: '2',
    title: 'Apple Watch Series 8 45mm',
    price: 32000,
    location: 'Центральный',
    category: 'Электроника',
    views: 89,
    favorites: 5,
    image: 'https://picsum.photos/seed/watch/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
  },
  {
    id: '3',
    title: 'MacBook Pro M2 16/512',
    price: 145000,
    location: 'Московский',
    category: 'Электроника',
    views: 256,
    favorites: 34,
    image: 'https://picsum.photos/seed/macbook/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
    isTop: true
  },
  {
    id: '4',
    title: 'Велосипед горный Forward 29',
    price: 15000,
    location: 'Заволжский',
    category: 'Транспорт',
    views: 312,
    favorites: 45,
    image: 'https://picsum.photos/seed/bike/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
  },
  {
    id: '5',
    title: 'Кроссовки Nike Air Force 1',
    price: 4500,
    location: 'Пролетарский',
    category: 'Одежда',
    views: 156,
    favorites: 23,
    image: 'https://picsum.photos/seed/shoes/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 1, // 1 hour ago
  },
  {
    id: '6',
    title: 'Lada Vesta 2021 Luxe',
    price: 1200000,
    location: 'Московский',
    category: 'Транспорт',
    views: 1205,
    favorites: 89,
    image: 'https://picsum.photos/seed/car1/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 12, // 12 hours ago
    isUrgent: true
  },
  {
    id: '7',
    title: 'BMW X5 2019 M-Sport',
    price: 5400000,
    location: 'Центральный',
    category: 'Транспорт',
    views: 3402,
    favorites: 210,
    image: 'https://picsum.photos/seed/car2/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 72, // 3 days ago
    isTop: true
  },
  {
    id: '8',
    title: 'Sony PlayStation 5 + 2 игры',
    price: 48000,
    location: 'Заволжский',
    category: 'Электроника',
    views: 890,
    favorites: 67,
    image: 'https://picsum.photos/seed/ps5/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 3, // 3 hours ago
  },
  {
    id: '9',
    title: 'Samsung S23 Ultra 512GB',
    price: 92000,
    location: 'Пролетарский',
    category: 'Электроника',
    views: 456,
    favorites: 32,
    image: 'https://picsum.photos/seed/s23/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 4, // 4 hours ago
  },
  {
    id: '10',
    title: 'Квартира 2-к, 64м²',
    price: 5200000,
    location: 'Заволжский',
    category: 'Недвижимость',
    views: 2341,
    favorites: 156,
    image: 'https://picsum.photos/seed/flat/400/400',
    createdAt: Date.now() - 1000 * 60 * 60 * 10, // 10 hours ago
  }
];
