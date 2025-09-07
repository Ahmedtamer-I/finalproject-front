import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { BookService } from '../../services/book-service';
import { Book } from '../../models/book.model';
import { CartService } from '../../services/cart.service'; // ✅ import

@Component({
  selector: 'book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit {
  private bookService = inject(BookService);
  constructor(private router: Router) {};
  private cartService = inject(CartService); // ✅ inject properly

  books: Book[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.books = data;
        this.isLoading = false;
        console.log('Books loaded:', this.books);
      },
      error: (err) => {
        this.errorMessage = 'Failed to load books';
        this.isLoading = false;
        console.error('Error loading books:', err);
      }
    });
  }


addToCart(bookId: string) {
  this.cartService.addToCart(bookId).subscribe({
    next: (res: any) => {   // 👈 added :any
      console.log('Book added to cart ', res);
      alert(res.message || 'Book added to cart!');
    },
    error: (err: any) => {
      console.error('Error adding to cart :', err);
      alert('Error adding to cart');
    }
    });
  }
  gotoAddBook() {
    this.router.navigate(['addBook']);
  }
}
