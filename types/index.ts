// types/index.ts
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  fileSize: string;
  downloads: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface BankDetails {
  accountNumber: string;
  accountTitle: string;
  bankName: string;
  amount: number;
}