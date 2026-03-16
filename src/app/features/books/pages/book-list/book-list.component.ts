import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../../core/services/book.service';
import { BookResponse } from '../../../../models';

@Component({
  selector: 'app-book-list',
  imports: [RouterLink, DecimalPipe],
  template: `
    <div>
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-text">Discover Books</h1>
        <a
          routerLink="/books/search"
          class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors no-underline text-sm"
        >
          Search Books
        </a>
      </div>

      <!-- Trending Section -->
      @if (trendingBooks().length > 0) {
        <section class="mb-10">
          <h2 class="text-xl font-semibold text-text mb-4">Trending</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (book of trendingBooks(); track book.id) {
              <a
                [routerLink]="['/books', book.id]"
                class="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow no-underline group"
              >
                <div class="aspect-[2/3] bg-surface-dark rounded-lg mb-3 overflow-hidden">
                  @if (book.coverUrl) {
                    <img
                      [src]="book.coverUrl"
                      [alt]="book.title"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  } @else {
                    <div
                      class="w-full h-full flex items-center justify-center text-text-muted text-sm"
                    >
                      No Cover
                    </div>
                  }
                </div>
                <h3 class="font-medium text-text text-sm line-clamp-2">{{ book.title }}</h3>
                <p class="text-text-muted text-xs mt-1">{{ book.author }}</p>
                @if (book.averageRating) {
                  <div class="flex items-center gap-1 mt-2">
                    <span class="text-accent text-xs">&#9733;</span>
                    <span class="text-xs text-text-muted">{{
                      book.averageRating | number: '1.1-1'
                    }}</span>
                  </div>
                }
              </a>
            }
          </div>
        </section>
      }

      <!-- All Books -->
      <section>
        <h2 class="text-xl font-semibold text-text mb-4">All Books</h2>
        @if (isLoading()) {
          <div class="flex justify-center py-12">
            <div class="text-text-muted">Loading books...</div>
          </div>
        } @else if (books().length === 0) {
          <div class="text-center py-12">
            <p class="text-text-muted text-lg">No books found</p>
            <p class="text-text-muted text-sm mt-2">Check back later for new additions</p>
          </div>
        } @else {
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            @for (book of books(); track book.id) {
              <a
                [routerLink]="['/books', book.id]"
                class="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow no-underline group"
              >
                <div class="aspect-[2/3] bg-surface-dark rounded-lg mb-3 overflow-hidden">
                  @if (book.coverUrl) {
                    <img
                      [src]="book.coverUrl"
                      [alt]="book.title"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  } @else {
                    <div
                      class="w-full h-full flex items-center justify-center text-text-muted text-sm"
                    >
                      No Cover
                    </div>
                  }
                </div>
                <h3 class="font-medium text-text text-sm line-clamp-2">{{ book.title }}</h3>
                <p class="text-text-muted text-xs mt-1">{{ book.author }}</p>
                @if (book.averageRating) {
                  <div class="flex items-center gap-1 mt-2">
                    <span class="text-accent text-xs">&#9733;</span>
                    <span class="text-xs text-text-muted">{{
                      book.averageRating | number: '1.1-1'
                    }}</span>
                  </div>
                }
              </a>
            }
          </div>
        }
      </section>
    </div>
  `,
})
export class BookListComponent implements OnInit {
  private readonly bookService = inject(BookService);

  readonly books = signal<BookResponse[]>([]);
  readonly trendingBooks = signal<BookResponse[]>([]);
  readonly isLoading = signal(true);

  ngOnInit(): void {
    this.loadBooks();
    this.loadTrending();
  }

  private loadBooks(): void {
    this.bookService.getAll(0, 20).subscribe({
      next: (response) => {
        this.books.set(response.content);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  private loadTrending(): void {
    this.bookService.getTrending(0, 5).subscribe({
      next: (response) => {
        this.trendingBooks.set(response.content);
      },
    });
  }
}
