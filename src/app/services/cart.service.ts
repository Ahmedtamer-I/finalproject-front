import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:5000/cart';

  constructor(private http: HttpClient) {}

  addToCart(bookId: string, quantity: number = 1) {
    return this.http.post(`${this.apiUrl}/add`, { bookId, quantity });
  }

  getCart() {
    return this.http.get(this.apiUrl);
  }

  removeFromCart(bookId: string) {
    return this.http.delete(`${this.apiUrl}/remove/${bookId}`);
  }
  
}
