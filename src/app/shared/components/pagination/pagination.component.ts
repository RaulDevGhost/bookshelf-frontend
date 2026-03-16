import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  template: `
    @if (totalPages() > 1) {
      <div class="flex justify-center items-center gap-2 mt-8">
        <button
          (click)="pageChange.emit(currentPage() - 1)"
          [disabled]="currentPage() === 0"
          class="px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          [class]="currentPage() === 0 ? 'text-text-muted' : 'text-text hover:bg-surface-dark'"
        >
          Previous
        </button>

        @for (page of visiblePages(); track page) {
          @if (page === -1) {
            <span class="px-2 text-text-muted">...</span>
          } @else {
            <button
              (click)="pageChange.emit(page)"
              class="w-9 h-9 text-sm rounded-lg transition-colors cursor-pointer"
              [class]="
                page === currentPage() ? 'bg-primary text-white' : 'text-text hover:bg-surface-dark'
              "
            >
              {{ page + 1 }}
            </button>
          }
        }

        <button
          (click)="pageChange.emit(currentPage() + 1)"
          [disabled]="currentPage() === totalPages() - 1"
          class="px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          [class]="
            currentPage() === totalPages() - 1
              ? 'text-text-muted'
              : 'text-text hover:bg-surface-dark'
          "
        >
          Next
        </button>
      </div>
    }
  `,
})
export class PaginationComponent {
  readonly currentPage = input<number>(0);
  readonly totalPages = input<number>(0);
  readonly pageChange = output<number>();

  protected visiblePages(): number[] {
    const total = this.totalPages();
    const current = this.currentPage();

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i);
    }

    const pages: number[] = [];

    // Always show first page
    pages.push(0);

    if (current > 2) {
      pages.push(-1); // ellipsis
    }

    // Show pages around current
    for (let i = Math.max(1, current - 1); i <= Math.min(total - 2, current + 1); i++) {
      pages.push(i);
    }

    if (current < total - 3) {
      pages.push(-1); // ellipsis
    }

    // Always show last page
    pages.push(total - 1);

    return pages;
  }
}
