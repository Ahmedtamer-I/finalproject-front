export interface Book {
  _id: string;
  title: string;
  author?: string; 
  price?: number;
  description?: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
