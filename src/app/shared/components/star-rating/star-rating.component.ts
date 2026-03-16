import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  template: `
    <div class="flex items-center gap-0.5">
      @for (star of stars; track star) {
        @if (interactive()) {
          <button
            type="button"
            (click)="ratingChange.emit(star)"
            (mouseenter)="hoveredStar = star"
            (mouseleave)="hoveredStar = 0"
            class="cursor-pointer transition-colors"
            [class]="getStarClass(star)"
            [style.font-size]="starSize()"
          >
            &#9733;
          </button>
        } @else {
          <span [class]="getStarClass(star)" [style.font-size]="starSize()">&#9733;</span>
        }
      }
    </div>
  `,
})
export class StarRatingComponent {
  readonly rating = input<number>(0);
  readonly interactive = input<boolean>(false);
  readonly starSize = input<string>('1rem');
  readonly ratingChange = output<number>();

  readonly stars = [1, 2, 3, 4, 5];
  hoveredStar = 0;

  protected getStarClass(star: number): string {
    const effectiveRating = this.hoveredStar || this.rating();
    return star <= effectiveRating ? 'text-accent' : 'text-border';
  }
}
