import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  template: `
    <div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm">
      @for (toast of notificationService.toasts(); track toast.id) {
        <div
          class="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm animate-slide-in"
          [class]="getToastClass(toast.type)"
        >
          <span class="shrink-0">{{ getIcon(toast.type) }}</span>
          <span class="flex-1">{{ toast.message }}</span>
          <button
            (click)="notificationService.dismiss(toast.id)"
            class="shrink-0 opacity-60 hover:opacity-100 transition-opacity cursor-pointer text-lg leading-none"
          >
            &times;
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    @keyframes slide-in {
      from {
        opacity: 0;
        transform: translateX(100%);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    .animate-slide-in {
      animation: slide-in 0.3s ease-out;
    }
  `,
})
export class ToastContainerComponent {
  readonly notificationService = inject(NotificationService);

  getToastClass(type: string): string {
    switch (type) {
      case 'success':
        return 'bg-green-50 text-green-800 border border-green-200';
      case 'error':
        return 'bg-red-50 text-red-800 border border-red-200';
      case 'warning':
        return 'bg-amber-50 text-amber-800 border border-amber-200';
      default:
        return 'bg-blue-50 text-blue-800 border border-blue-200';
    }
  }

  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return '\u2705';
      case 'error':
        return '\u274C';
      case 'warning':
        return '\u26A0\uFE0F';
      default:
        return '\u2139\uFE0F';
    }
  }
}
