import { Routes } from '@angular/router';
import { HeroSection } from './components/hero-section/hero-section';
import { BookListComponent } from './components/book-list/book-list';
import { Component } from '@angular/core';
import { AddBook } from './add-book/add-book';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroSection, BookListComponent],
  template: `
    <app-hero-section></app-hero-section>
    <book-list></book-list>
  `
})
export class Home {}

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', loadComponent: () => import('./auth/login/login').then(m => m.Login) },
  { path: 'signup', loadComponent: () => import('./auth/signup/signup').then(m => m.Signup) },
    {
    path: 'addBook',
    component: AddBook,
    title: 'Add Book',

  },
  { path: '**', redirectTo: '' }
];
