import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BookService } from '../../../../core/services/book.service';
import { BookResponse } from '../../../../models';

@Component({
  selector: 'app-book-search',
  imports: [RouterLink, FormsModule, DecimalPipe],
  template: `
    <div>
      <h1 class="text-3xl font-bold text-text mb-6">Search Books</h1>

      <!-- Search Input -->
      <div class="mb-8">
        <input
          type="text"
          [ngModel]="searchQuery()"
          (ngModelChange)="onSearchChange($event)"
          class="w-full px-6 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-lg"
          placeholder="Search by title, author, or ISBN..."
        />
      </div>

      <!-- Results -->
      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Searching...</div>
        </div>
      } @else if (searchQuery() && results().length === 0) {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">No books found for "{{ searchQuery() }}"</p>
        </div>
      } @else if (results().length > 0) {
        <div class="space-y-4">
          @for (book of results(); track book.id) {
            <a
              [routerLink]="['/books', book.id]"
              class="flex gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow no-underline"
            >
              <div class="w-16 h-24 bg-surface-dark rounded-lg shrink-0 overflow-hidden">
                @if (book.coverUrl) {
                  <img
                    [src]="book.coverUrl"
                    [alt]="book.title"
                    class="w-full h-full object-cover"
                  />
                }
              </div>
              <div>
                <h3 class="font-medium text-text">{{ book.title }}</h3>
                <p class="text-text-muted text-sm">{{ book.author }}</p>
                @if (book.averageRating) {
                  <div class="flex items-center gap-1 mt-1">
                    <span class="text-accent text-sm">&#9733;</span>
                    <span class="text-sm text-text-muted">{{
                      book.averageRating | number: '1.1-1'
                    }}</span>
                  </div>
                }
              </div>
            </a>
          }
        </div>
      }
    </div>
  `,
})
export class BookSearchComponent {
  private readonly bookService = inject(BookService);
  private readonly searchSubject = new Subject<string>();

  readonly searchQuery = signal('');
  readonly results = signal<BookResponse[]>([]);
  readonly isLoading = signal(false);

  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query.trim()) {
            return of(null);
          }
          this.isLoading.set(true);
          return this.bookService.search(query);
        }),
        takeUntilDestroyed(),
      )
      .subscribe((response) => {
        if (response) {
          this.results.set(response.content);
        } else {
          this.results.set([]);
        }
        this.isLoading.set(false);
      });
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
    this.searchSubject.next(query);
  }
}
