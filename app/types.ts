/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'signatures' | 'south-indian' | 'kerala-specials' | 'drinks';
  rating: number;
  tags: string[];
  image: string;
  isSpicy?: boolean;
  isVeg?: boolean;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  time: string;
  text: string;
  avatar: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableId: string;
  dietaryNotes?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface Table {
  id: string;
  name: string;
  capacity: number;
  status: 'available' | 'reserved' | 'selected';
  type: 'booth' | 'window' | 'garden' | 'main-hall';
}
