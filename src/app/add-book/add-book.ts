import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../services/book-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-book.html',
  styleUrls: ['./add-book.css']
})
export class AddBook implements OnInit {
  bookForm!: FormGroup;
  private bookService = inject(BookService);
  selectedFile: File | null = null;

  ngOnInit(): void {
    this.bookForm = new FormGroup({
      title: new FormControl(null),
      author: new FormControl(null),
      description: new FormControl(null),
      price: new FormControl(null),
      genres: new FormControl(null),
      characters: new FormControl(null),
      releaseYear: new FormControl(null),
      releaseDate: new FormControl(null),
      pages: new FormControl(null),
      isAvailable: new FormControl(null),
      coverImage: new FormControl(null) // for file
    });
  }

  // File input handler
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) this.selectedFile = file;
  }

  // Submit form
  onSubmit() {
    if (!this.bookForm.valid) {
      alert('Please fill in all required fields');
      return;
    }

    const formValue = this.bookForm.value;

    // Prepare object to match BookService.createBook
    const bookData: any = {
      title: formValue.title,
      author: formValue.author,
      description: formValue.description,
      price: formValue.price,
      image: this.selectedFile
    };

    this.bookService.createBook(bookData).subscribe({
      next: (res) => {
        console.log('Book created:', res);
        alert('Book successfully created!');
        this.bookForm.reset();
        this.selectedFile = null;
      },
      error: (err) => {
        console.error('Error creating book:', err);
        alert('Failed to create book.');
      }
    });
  }
}
