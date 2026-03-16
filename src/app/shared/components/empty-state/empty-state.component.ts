import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="text-center py-12">
      @if (icon()) {
        <div class="text-4xl mb-4">{{ icon() }}</div>
      }
      <p class="text-text-muted text-lg">{{ title() }}</p>
      @if (message()) {
        <p class="text-text-muted text-sm mt-2">{{ message() }}</p>
      }
      <ng-content />
    </div>
  `,
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly message = input<string>('');
  readonly icon = input<string>('');
}
