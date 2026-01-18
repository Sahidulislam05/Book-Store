export interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  password?: string;
  image?: string;
}

export interface BookFormData {
  title: string;
  author: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}
