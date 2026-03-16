import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../../core/services/book.service';
import { ReviewService } from '../../../../core/services/review.service';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { BookResponse, ReviewResponse } from '../../../../models';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink, DecimalPipe, FormsModule],
  template: `
    <div>
      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading book details...</div>
        </div>
      } @else if (book()) {
        <div class="bg-white rounded-2xl shadow-sm p-8">
          <div class="flex flex-col md:flex-row gap-8">
            <!-- Cover -->
            <div class="w-full md:w-64 shrink-0">
              <div class="aspect-[2/3] bg-surface-dark rounded-xl overflow-hidden">
                @if (book()!.coverUrl) {
                  <img
                    [src]="book()!.coverUrl"
                    [alt]="book()!.title"
                    class="w-full h-full object-cover"
                  />
                } @else {
                  <div class="w-full h-full flex items-center justify-center text-text-muted">
                    No Cover
                  </div>
                }
              </div>
            </div>

            <!-- Details -->
            <div class="flex-1">
              <h1 class="text-3xl font-bold text-text mb-2">{{ book()!.title }}</h1>
              <p class="text-lg text-text-muted mb-4">by {{ book()!.author }}</p>

              <div class="flex items-center gap-4 mb-6">
                @if (book()!.averageRating) {
                  <div class="flex items-center gap-1">
                    <span class="text-accent text-lg">&#9733;</span>
                    <span class="font-semibold">{{ book()!.averageRating | number: '1.1-1' }}</span>
                  </div>
                }
                @if (book()!.pageCount) {
                  <span class="text-text-muted text-sm">{{ book()!.pageCount }} pages</span>
                }
                @if (book()!.publishedYear) {
                  <span class="text-text-muted text-sm">{{ book()!.publishedYear }}</span>
                }
              </div>

              @if (book()!.genre) {
                <span
                  class="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-4"
                >
                  {{ book()!.genre }}
                </span>
              }

              @if (book()!.description) {
                <p class="text-text leading-relaxed mb-6">{{ book()!.description }}</p>
              }

              <div class="grid grid-cols-2 gap-4 text-sm">
                @if (book()!.isbn) {
                  <div>
                    <span class="text-text-muted">ISBN:</span>
                    <span class="ml-2 text-text">{{ book()!.isbn }}</span>
                  </div>
                }
                @if (book()!.publisher) {
                  <div>
                    <span class="text-text-muted">Publisher:</span>
                    <span class="ml-2 text-text">{{ book()!.publisher }}</span>
                  </div>
                }
                @if (book()!.language) {
                  <div>
                    <span class="text-text-muted">Language:</span>
                    <span class="ml-2 text-text">{{ book()!.language }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <!-- Write Review Section -->
        @if (authService.isAuthenticated()) {
          <section class="mt-8">
            @if (showReviewForm()) {
              <div class="bg-white rounded-xl p-6 shadow-sm">
                <h2 class="text-lg font-semibold text-text mb-4">Write a Review</h2>
                <div class="space-y-4">
                  <!-- Star Rating -->
                  <div>
                    <label class="block text-sm font-medium text-text mb-2">Rating</label>
                    <div class="flex gap-1">
                      @for (star of [1, 2, 3, 4, 5]; track star) {
                        <button
                          type="button"
                          (click)="reviewRating = star"
                          class="text-2xl cursor-pointer transition-colors"
                          [class]="
                            star <= reviewRating
                              ? 'text-accent'
                              : 'text-border hover:text-accent/50'
                          "
                        >
                          &#9733;
                        </button>
                      }
                    </div>
                  </div>

                  <input
                    type="text"
                    [(ngModel)]="reviewTitle"
                    class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Review title (optional)"
                  />

                  <textarea
                    [(ngModel)]="reviewContent"
                    rows="4"
                    class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    placeholder="Write your review..."
                  ></textarea>

                  <label class="flex items-center gap-2 text-sm text-text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      [(ngModel)]="reviewSpoilers"
                      class="rounded border-border"
                    />
                    Contains spoilers
                  </label>

                  <div class="flex gap-3">
                    <button
                      (click)="submitReview()"
                      [disabled]="reviewRating === 0 || isSubmitting()"
                      class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {{ isSubmitting() ? 'Submitting...' : 'Submit Review' }}
                    </button>
                    <button
                      (click)="showReviewForm.set(false)"
                      class="px-6 py-2 bg-surface-dark text-text rounded-lg hover:bg-border transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  @if (reviewError()) {
                    <p class="text-danger text-sm">{{ reviewError() }}</p>
                  }
                </div>
              </div>
            } @else {
              <button
                (click)="showReviewForm.set(true)"
                class="w-full py-3 bg-white rounded-xl shadow-sm text-primary font-medium hover:bg-primary/5 transition-colors cursor-pointer"
              >
                Write a Review
              </button>
            }
          </section>
        }

        <!-- Reviews Section -->
        <section class="mt-6">
          <h2 class="text-xl font-semibold text-text mb-4">
            Reviews
            @if (reviews().length > 0) {
              <span class="text-text-muted text-base font-normal">({{ reviews().length }})</span>
            }
          </h2>
          @if (reviews().length === 0) {
            <div class="bg-white rounded-xl p-8 text-center">
              <p class="text-text-muted">No reviews yet. Be the first to review this book!</p>
            </div>
          } @else {
            <div class="space-y-4">
              @for (review of reviews(); track review.id) {
                <div class="bg-white rounded-xl p-6 shadow-sm">
                  <div class="flex items-center gap-3 mb-3">
                    <div
                      class="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center"
                    >
                      @if (review.userProfilePicture) {
                        <img
                          [src]="review.userProfilePicture"
                          [alt]="review.username"
                          class="w-full h-full object-cover rounded-full"
                        />
                      } @else {
                        <span class="text-primary text-sm font-medium">
                          {{ review.username.charAt(0).toUpperCase() }}
                        </span>
                      }
                    </div>
                    <div>
                      <a
                        [routerLink]="['/users', review.userId]"
                        class="font-medium text-text text-sm no-underline hover:text-primary"
                      >
                        {{ review.username }}
                      </a>
                      <div class="flex items-center gap-1">
                        @for (star of [1, 2, 3, 4, 5]; track star) {
                          <span
                            class="text-xs"
                            [class]="star <= review.rating ? 'text-accent' : 'text-border'"
                            >&#9733;</span
                          >
                        }
                      </div>
                    </div>
                  </div>
                  @if (review.title) {
                    <h3 class="font-medium text-text mb-1">{{ review.title }}</h3>
                  }
                  @if (review.containsSpoilers) {
                    @if (revealedSpoilers().has(review.id)) {
                      <p class="text-text-muted text-sm">{{ review.content }}</p>
                    } @else {
                      <button
                        (click)="revealSpoiler(review.id)"
                        class="text-sm text-warning hover:underline cursor-pointer"
                      >
                        This review contains spoilers. Click to reveal.
                      </button>
                    }
                  } @else if (review.content) {
                    <p class="text-text-muted text-sm">{{ review.content }}</p>
                  }
                  <div class="mt-3 flex items-center gap-3 text-xs text-text-muted">
                    <button
                      (click)="toggleLike(review.id)"
                      class="flex items-center gap-1 hover:text-danger transition-colors cursor-pointer"
                    >
                      <span>&#9825;</span>
                      <span>{{ review.likesCount }}</span>
                    </button>
                    @if (review.containsSpoilers) {
                      <span class="text-warning">Spoilers</span>
                    }
                  </div>
                </div>
              }
            </div>
          }
        </section>
      } @else {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">Book not found</p>
          <a routerLink="/books" class="text-primary mt-4 inline-block">Back to Books</a>
        </div>
      }
    </div>
  `,
})
export class BookDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly bookService = inject(BookService);
  private readonly reviewService = inject(ReviewService);
  private readonly notificationService = inject(NotificationService);
  readonly authService = inject(AuthService);

  readonly book = signal<BookResponse | null>(null);
  readonly reviews = signal<ReviewResponse[]>([]);
  readonly isLoading = signal(true);
  readonly showReviewForm = signal(false);
  readonly isSubmitting = signal(false);
  readonly reviewError = signal('');
  readonly revealedSpoilers = signal(new Set<number>());

  // Review form fields
  reviewRating = 0;
  reviewTitle = '';
  reviewContent = '';
  reviewSpoilers = false;

  private bookId = 0;

  ngOnInit(): void {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.bookId) {
      this.loadBook(this.bookId);
      this.loadReviews(this.bookId);
    }
  }

  submitReview(): void {
    if (this.reviewRating === 0) return;

    this.isSubmitting.set(true);
    this.reviewError.set('');

    this.reviewService
      .create({
        bookId: this.bookId,
        rating: this.reviewRating,
        title: this.reviewTitle || undefined,
        content: this.reviewContent || undefined,
        containsSpoilers: this.reviewSpoilers,
      })
      .subscribe({
        next: (review) => {
          this.reviews.update((reviews) => [review, ...reviews]);
          this.resetReviewForm();
          this.isSubmitting.set(false);
          this.showReviewForm.set(false);
          this.notificationService.success('Review submitted successfully!');
        },
        error: (err) => {
          this.reviewError.set(err.error?.message || 'Failed to submit review');
          this.isSubmitting.set(false);
        },
      });
  }

  toggleLike(reviewId: number): void {
    if (!this.authService.isAuthenticated()) return;

    this.reviewService.toggleLike(reviewId).subscribe({
      next: () => {
        this.reviews.update((reviews) =>
          reviews.map((r) => (r.id === reviewId ? { ...r, likesCount: r.likesCount + 1 } : r)),
        );
      },
    });
  }

  revealSpoiler(reviewId: number): void {
    this.revealedSpoilers.update((set) => {
      const next = new Set(set);
      next.add(reviewId);
      return next;
    });
  }

  private loadBook(id: number): void {
    this.bookService.getById(id).subscribe({
      next: (book) => {
        this.book.set(book);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  private loadReviews(bookId: number): void {
    this.reviewService.getByBook(bookId, 0, 10).subscribe({
      next: (response) => {
        this.reviews.set(response.content);
      },
    });
  }

  private resetReviewForm(): void {
    this.reviewRating = 0;
    this.reviewTitle = '';
    this.reviewContent = '';
    this.reviewSpoilers = false;
  }
}
