import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/books'; // adjust if backend runs on another port

  // ✅ Create a new book (supports image upload)
  createBook(bookData: {
    title: string;
    author?: string;
    price?: number;
    description?: string;
    image?: File;
  }): Observable<any> {
    const formData = new FormData();
    formData.append('title', bookData.title);
    if (bookData.author) formData.append('author', bookData.author);
    if (bookData.price != null) formData.append('price', bookData.price.toString());
    if (bookData.description) formData.append('description', bookData.description);
    if (bookData.image) formData.append('image', bookData.image);
    return this.http.post<any>(this.apiUrl, formData);
  }

  // ✅ Get all books
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  // ✅ Get book by ID
  getBookById(id: string): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  // ✅ Update book by ID (supports image upload)
  updateBook(id: string, updatedData: Partial<Book> & { image?: File }): Observable<any> {
    const formData = new FormData();
    if (updatedData.title) formData.append('title', updatedData.title);
    if (updatedData.author) formData.append('author', updatedData.author);
    if (updatedData.price != null) formData.append('price', updatedData.price.toString());
    if (updatedData.description) formData.append('description', updatedData.description);
    if (updatedData.image) formData.append('image', updatedData.image);
    return this.http.put<any>(`${this.apiUrl}/${id}`, formData);
  }

  // ✅ Delete book by ID
  deleteBook(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
