import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReviewService } from '../../../../core/services/review.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ReviewResponse } from '../../../../models';

@Component({
  selector: 'app-my-reviews',
  imports: [RouterLink],
  template: `
    <div>
      <h1 class="text-3xl font-bold text-text mb-8">My Reviews</h1>

      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading reviews...</div>
        </div>
      } @else if (reviews().length === 0) {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">You haven't written any reviews yet</p>
          <a routerLink="/books" class="text-primary text-sm mt-2 inline-block no-underline">
            Browse books to review
          </a>
        </div>
      } @else {
        <div class="space-y-4">
          @for (review of reviews(); track review.id) {
            <div class="bg-white rounded-xl p-6 shadow-sm">
              <div class="flex gap-4">
                <!-- Book cover -->
                <a
                  [routerLink]="['/books', review.bookId]"
                  class="w-16 h-24 bg-surface-dark rounded-lg shrink-0 overflow-hidden"
                >
                  @if (review.bookCoverImage) {
                    <img
                      [src]="review.bookCoverImage"
                      [alt]="review.bookTitle"
                      class="w-full h-full object-cover"
                    />
                  }
                </a>

                <div class="flex-1">
                  <a
                    [routerLink]="['/books', review.bookId]"
                    class="font-semibold text-text no-underline hover:text-primary"
                  >
                    {{ review.bookTitle }}
                  </a>
                  <p class="text-text-muted text-sm">{{ review.bookAuthor }}</p>

                  <div class="flex items-center gap-1 mt-2">
                    @for (star of [1, 2, 3, 4, 5]; track star) {
                      <span
                        class="text-sm"
                        [class]="star <= review.rating ? 'text-accent' : 'text-border'"
                        >&#9733;</span
                      >
                    }
                  </div>

                  @if (review.title) {
                    <h3 class="font-medium text-text mt-2">{{ review.title }}</h3>
                  }
                  @if (review.content) {
                    <p class="text-text-muted text-sm mt-1 line-clamp-3">{{ review.content }}</p>
                  }

                  <div class="mt-3 flex items-center gap-4 text-xs text-text-muted">
                    <span>{{ review.likesCount }} likes</span>
                    @if (review.containsSpoilers) {
                      <span class="text-warning">Contains spoilers</span>
                    }
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-col gap-2 shrink-0">
                  <button
                    (click)="deleteReview(review.id)"
                    class="px-3 py-1 text-sm text-danger hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Pagination -->
        @if (!isLastPage()) {
          <div class="flex justify-center mt-8">
            <button
              (click)="loadMore()"
              class="px-6 py-2 bg-surface-dark text-text rounded-lg hover:bg-border transition-colors cursor-pointer"
            >
              Load More
            </button>
          </div>
        }
      }
    </div>
  `,
})
export class MyReviewsComponent implements OnInit {
  private readonly reviewService = inject(ReviewService);
  private readonly authService = inject(AuthService);

  readonly reviews = signal<ReviewResponse[]>([]);
  readonly isLoading = signal(true);
  readonly isLastPage = signal(false);

  private currentPage = 0;

  ngOnInit(): void {
    this.loadReviews();
  }

  loadMore(): void {
    this.currentPage++;
    this.loadReviews(true);
  }

  deleteReview(id: number): void {
    this.reviewService.delete(id).subscribe({
      next: () => {
        this.reviews.update((reviews) => reviews.filter((r) => r.id !== id));
      },
    });
  }

  private loadReviews(append = false): void {
    const userId = this.authService.currentUser()?.userId;
    if (!userId) return;

    this.reviewService.getByUser(userId, this.currentPage, 10).subscribe({
      next: (response) => {
        if (append) {
          this.reviews.update((prev) => [...prev, ...response.content]);
        } else {
          this.reviews.set(response.content);
        }
        this.isLastPage.set(response.last);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
