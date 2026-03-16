import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="flex justify-center items-center" [class]="containerClass()">
      <div
        class="animate-spin rounded-full border-2 border-border border-t-primary"
        [class]="sizeClass()"
      ></div>
      @if (message()) {
        <span class="ml-3 text-text-muted text-sm">{{ message() }}</span>
      }
    </div>
  `,
})
export class LoadingSpinnerComponent {
  readonly message = input<string>('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly containerClass = input<string>('py-12');

  protected sizeClass(): string {
    switch (this.size()) {
      case 'sm':
        return 'w-5 h-5';
      case 'lg':
        return 'w-12 h-12';
      default:
        return 'w-8 h-8';
    }
  }
}
