import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/books/pages/book-list/book-list.component').then(
            (m) => m.BookListComponent,
          ),
      },
      {
        path: 'books',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./features/books/pages/book-list/book-list.component').then(
                (m) => m.BookListComponent,
              ),
          },
          {
            path: 'search',
            loadComponent: () =>
              import('./features/books/pages/book-search/book-search.component').then(
                (m) => m.BookSearchComponent,
              ),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./features/books/pages/book-detail/book-detail.component').then(
                (m) => m.BookDetailComponent,
              ),
          },
        ],
      },
      {
        path: 'users',
        canActivate: [authGuard],
        children: [
          {
            path: ':id',
            loadComponent: () =>
              import('./features/users/pages/user-profile/user-profile.component').then(
                (m) => m.UserProfileComponent,
              ),
          },
        ],
      },
      {
        path: 'profile',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/users/pages/my-profile/my-profile.component').then(
            (m) => m.MyProfileComponent,
          ),
      },
      {
        path: 'bookshelves',
        canActivate: [authGuard],
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./features/bookshelves/pages/bookshelf-list/bookshelf-list.component').then(
                (m) => m.BookshelfListComponent,
              ),
          },
          {
            path: ':id',
            loadComponent: () =>
              import('./features/bookshelves/pages/bookshelf-detail/bookshelf-detail.component').then(
                (m) => m.BookshelfDetailComponent,
              ),
          },
        ],
      },
      {
        path: 'reviews',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/reviews/pages/my-reviews/my-reviews.component').then(
            (m) => m.MyReviewsComponent,
          ),
      },
      {
        path: 'feed',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/activity/pages/activity-feed/activity-feed.component').then(
            (m) => m.ActivityFeedComponent,
          ),
      },
    ],
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/pages/register/register.component').then(
            (m) => m.RegisterComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
