import { Component, inject, signal, OnInit } from '@angular/core';
import { LowerCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookshelfService } from '../../../../core/services/bookshelf.service';
import { AuthService } from '../../../../core/services/auth.service';
import { BookshelfResponse, PrivacyLevel } from '../../../../models';

@Component({
  selector: 'app-bookshelf-list',
  imports: [RouterLink, FormsModule, LowerCasePipe],
  template: `
    <div>
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-text">My Bookshelves</h1>
        <button
          (click)="showCreateForm.set(!showCreateForm())"
          class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors cursor-pointer text-sm"
        >
          {{ showCreateForm() ? 'Cancel' : 'New Bookshelf' }}
        </button>
      </div>

      <!-- Create Form -->
      @if (showCreateForm()) {
        <div class="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 class="text-lg font-semibold text-text mb-4">Create New Bookshelf</h2>
          <div class="space-y-4">
            <input
              type="text"
              [(ngModel)]="newName"
              class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Bookshelf name"
            />
            <textarea
              [(ngModel)]="newDescription"
              rows="2"
              class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
              placeholder="Description (optional)"
            ></textarea>
            <button
              (click)="createBookshelf()"
              [disabled]="!newName"
              class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 cursor-pointer"
            >
              Create
            </button>
          </div>
        </div>
      }

      <!-- Bookshelves -->
      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading bookshelves...</div>
        </div>
      } @else if (bookshelves().length === 0) {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">No bookshelves yet</p>
          <p class="text-text-muted text-sm mt-2">
            Create your first bookshelf to organize your books
          </p>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (shelf of bookshelves(); track shelf.id) {
            <a
              [routerLink]="['/bookshelves', shelf.id]"
              class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow no-underline"
            >
              <h3 class="font-semibold text-text text-lg mb-1">{{ shelf.name }}</h3>
              @if (shelf.description) {
                <p class="text-text-muted text-sm mb-3 line-clamp-2">{{ shelf.description }}</p>
              }
              <div class="flex items-center justify-between text-sm">
                <span class="text-text-muted">{{ shelf.bookCount }} books</span>
                <span
                  class="px-2 py-0.5 rounded-full text-xs"
                  [class]="
                    shelf.privacy === 'PUBLIC'
                      ? 'bg-green-50 text-success'
                      : shelf.privacy === 'FRIENDS'
                        ? 'bg-blue-50 text-secondary'
                        : 'bg-gray-100 text-text-muted'
                  "
                >
                  {{ shelf.privacy | lowercase }}
                </span>
              </div>
            </a>
          }
        </div>
      }
    </div>
  `,
})
export class BookshelfListComponent implements OnInit {
  private readonly bookshelfService = inject(BookshelfService);
  private readonly authService = inject(AuthService);

  readonly bookshelves = signal<BookshelfResponse[]>([]);
  readonly isLoading = signal(true);
  readonly showCreateForm = signal(false);

  newName = '';
  newDescription = '';

  ngOnInit(): void {
    this.loadBookshelves();
  }

  createBookshelf(): void {
    if (!this.newName.trim()) return;

    this.bookshelfService
      .create({
        name: this.newName,
        description: this.newDescription || undefined,
        privacy: PrivacyLevel.PUBLIC,
      })
      .subscribe({
        next: () => {
          this.newName = '';
          this.newDescription = '';
          this.showCreateForm.set(false);
          this.loadBookshelves();
        },
      });
  }

  private loadBookshelves(): void {
    const userId = this.authService.currentUser()?.userId;
    if (!userId) return;

    this.bookshelfService.getByUserId(userId).subscribe({
      next: (shelves) => {
        this.bookshelves.set(shelves);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
