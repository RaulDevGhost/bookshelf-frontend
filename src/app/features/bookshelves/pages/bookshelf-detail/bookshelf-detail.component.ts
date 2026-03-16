import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe, LowerCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookshelfService } from '../../../../core/services/bookshelf.service';
import { BookshelfResponse, BookshelfBookResponse } from '../../../../models';

@Component({
  selector: 'app-bookshelf-detail',
  imports: [RouterLink, DecimalPipe, LowerCasePipe],
  template: `
    <div>
      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading bookshelf...</div>
        </div>
      } @else if (bookshelf()) {
        <div class="mb-8">
          <div class="flex items-center justify-between mb-2">
            <h1 class="text-3xl font-bold text-text">{{ bookshelf()!.name }}</h1>
            <a
              routerLink="/bookshelves"
              class="text-sm text-text-muted hover:text-text no-underline"
            >
              Back to Shelves
            </a>
          </div>
          @if (bookshelf()!.description) {
            <p class="text-text-muted">{{ bookshelf()!.description }}</p>
          }
          <div class="flex gap-4 mt-2 text-sm text-text-muted">
            <span>{{ bookshelf()!.bookCount }} books</span>
            <span class="capitalize">{{ bookshelf()!.privacy | lowercase }}</span>
          </div>
        </div>

        <!-- Books in Shelf -->
        @if (books().length === 0) {
          <div class="bg-white rounded-xl p-8 text-center">
            <p class="text-text-muted">This bookshelf is empty</p>
            <a routerLink="/books" class="text-primary text-sm mt-2 inline-block">
              Browse books to add
            </a>
          </div>
        } @else {
          <div class="space-y-4">
            @for (item of books(); track item.id) {
              <div class="flex gap-4 bg-white rounded-xl p-4 shadow-sm">
                <a
                  [routerLink]="['/books', item.book.id]"
                  class="w-16 h-24 bg-surface-dark rounded-lg shrink-0 overflow-hidden"
                >
                  @if (item.book.coverUrl) {
                    <img
                      [src]="item.book.coverUrl"
                      [alt]="item.book.title"
                      class="w-full h-full object-cover"
                    />
                  }
                </a>
                <div class="flex-1">
                  <a
                    [routerLink]="['/books', item.book.id]"
                    class="font-medium text-text no-underline hover:text-primary"
                  >
                    {{ item.book.title }}
                  </a>
                  <p class="text-text-muted text-sm">{{ item.book.author }}</p>
                  @if (item.book.averageRating) {
                    <div class="flex items-center gap-1 mt-1">
                      <span class="text-accent text-sm">&#9733;</span>
                      <span class="text-sm text-text-muted">{{
                        item.book.averageRating | number: '1.1-1'
                      }}</span>
                    </div>
                  }
                </div>
                <button
                  (click)="removeBook(item.book.id)"
                  class="self-center px-3 py-1 text-sm text-danger hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  Remove
                </button>
              </div>
            }
          </div>
        }
      } @else {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">Bookshelf not found</p>
        </div>
      }
    </div>
  `,
})
export class BookshelfDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly bookshelfService = inject(BookshelfService);

  readonly bookshelf = signal<BookshelfResponse | null>(null);
  readonly books = signal<BookshelfBookResponse[]>([]);
  readonly isLoading = signal(true);

  private bookshelfId = 0;

  ngOnInit(): void {
    this.bookshelfId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.bookshelfId) {
      this.loadBookshelf();
      this.loadBooks();
    }
  }

  removeBook(bookId: number): void {
    this.bookshelfService.removeBook(this.bookshelfId, bookId).subscribe({
      next: () => {
        this.books.update((books) => books.filter((b) => b.book.id !== bookId));
      },
    });
  }

  private loadBookshelf(): void {
    this.bookshelfService.getById(this.bookshelfId).subscribe({
      next: (shelf) => {
        this.bookshelf.set(shelf);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  private loadBooks(): void {
    this.bookshelfService.getBooks(this.bookshelfId).subscribe({
      next: (books) => {
        this.books.set(books);
      },
    });
  }
}
