import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const notificationService = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          authService.logout();
          router.navigate(['/auth/login']);
          notificationService.warning('Session expired. Please log in again.');
          break;
        case 403:
          router.navigate(['/']);
          notificationService.error('You do not have permission to access this resource.');
          break;
        case 404:
          notificationService.error(error.error?.message || 'Resource not found.');
          break;
        case 0:
          notificationService.error(
            'Unable to connect to the server. Please check your connection.',
          );
          break;
        default:
          if (error.status >= 500) {
            notificationService.error('Server error. Please try again later.');
          }
          break;
      }

      return throwError(() => error);
    }),
  );
};
