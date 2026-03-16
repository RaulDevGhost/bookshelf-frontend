<p align="center">
  <img src="https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif" alt="Angular Logo" width="120">
</p>

<h1 align="center">Bookshelf Frontend</h1>

<p align="center">
  <strong>A full-featured social reading platform built from the ground up with Angular 21</strong>
  <br>
  <em>Deep-dive training project exploring every major Angular 21 feature and modern best practice</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21.2.0-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular 21">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.9">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Vitest-4.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest 4">
  <img src="https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node 22">
  <img src="https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS">
</p>

---

## About This Project

This repository is a **comprehensive training project** designed to master **Angular 21** and all its cutting-edge features. Instead of building toy examples, the goal was to build a **real-world, production-grade social reading platform** that exercises every major Angular 21 API in a meaningful context.

The application — **Bookshelf** — lets users discover books, manage personal bookshelves, write and like reviews, follow other readers, and browse a social activity feed. Every feature is implemented using the latest Angular 21 patterns and best practices.

---

## Angular 21 Features In Practice

This project serves as a hands-on exploration of the following Angular 21 features:

### Signals & Reactive State

| Feature                            | Where It's Used                                                         |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `signal()`                         | Component state management across all 17 components                     |
| `computed()`                       | Derived auth state (`isAuthenticated`, `token`) in `AuthService`        |
| `signal.set()` / `signal.update()` | Reactive mutations in every feature component                           |
| `input()` signal inputs            | `StarRatingComponent`, `PaginationComponent`, `LoadingSpinnerComponent` |
| `input.required()`                 | `EmptyStateComponent` required bindings                                 |
| `output()` signal outputs          | `StarRatingComponent`, `PaginationComponent` event emitters             |

### Standalone Architecture (Zero NgModules)

- **Every component is standalone** — the entire application contains no `NgModule` whatsoever
- App bootstraps via `bootstrapApplication()` with a functional config
- Template dependencies declared directly in `@Component({ imports: [...] })`
- This is the Angular 21 default — `standalone: true` is implicit

### Built-in Control Flow

All templates use the **new built-in control flow** syntax:

```html
@if (isLoading()) {
<app-loading-spinner />
} @else if (error()) {
<p>{{ error() }}</p>
} @else { @for (book of books(); track book.id) {
<app-book-card [book]="book" />
} }
```

No `*ngIf`, `*ngFor`, or `*ngSwitch` anywhere in the codebase.

### Functional Guards & Interceptors

```typescript
// Functional guard (not class-based)
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  // ...
};

// Functional interceptor (not class-based)
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  // ...
};
```

### Modern DI with `inject()`

Every component, service, guard, and interceptor uses the **`inject()` function** instead of constructor injection:

```typescript
export class BookListComponent {
  private bookService = inject(BookService);
  private router = inject(Router);
}
```

### Lazy Loading with `loadComponent`

All routes use **`loadComponent`** with dynamic `import()` for automatic code splitting — no lazy-loaded modules needed:

```typescript
{
  path: 'books/:id',
  loadComponent: () => import('./features/books/pages/book-detail/book-detail.component')
    .then(m => m.BookDetailComponent)
}
```

### Other Angular 21 APIs

| API                                          | Usage                                                        |
| -------------------------------------------- | ------------------------------------------------------------ |
| `withComponentInputBinding()`                | Route params bound directly as component inputs              |
| `provideBrowserGlobalErrorListeners()`       | New Angular 21 global error handling                         |
| `provideHttpClient(withInterceptors([...]))` | Functional HTTP client setup                                 |
| `takeUntilDestroyed()`                       | Automatic RxJS subscription cleanup in `BookSearchComponent` |
| `@angular/build:application`                 | Modern esbuild-based build system                            |
| `@angular/build:unit-test`                   | Vitest integration (replaces Karma/Jasmine)                  |
| Simplified file naming                       | `app.ts` instead of `app.component.ts`                       |

---

## Project Architecture

```
src/
 ├── main.ts                           # bootstrapApplication() entry point
 ├── styles.scss                       # Tailwind 4 + custom theme tokens
 ├── environments/                     # Dev & prod API configs
 │
 └── app/
      ├── app.ts                       # Root standalone component
      ├── app.config.ts                # Providers (router, http, interceptors)
      ├── app.routes.ts                # Lazy-loaded route definitions
      │
      ├── models/                      # TypeScript interfaces & enums
      │    ├── auth.model.ts           #   Auth request/response types
      │    ├── book.model.ts           #   Book domain types
      │    ├── bookshelf.model.ts      #   Bookshelf types
      │    ├── review.model.ts         #   Review & like types
      │    ├── user.model.ts           #   User & follow types
      │    ├── activity.model.ts       #   Activity feed types
      │    ├── api.model.ts            #   ErrorResponse, PaginatedResponse<T>
      │    └── enums.ts                #   BookSource, ReadingStatus, PrivacyLevel...
      │
      ├── core/
      │    ├── services/               # 7 injectable services
      │    │    ├── auth.service.ts     #   JWT auth with signal-based state
      │    │    ├── book.service.ts     #   Books CRUD, search, trending
      │    │    ├── bookshelf.service.ts#   Bookshelf management
      │    │    ├── review.service.ts   #   Reviews CRUD + like system
      │    │    ├── user.service.ts     #   Profiles, follow system, search
      │    │    ├── activity.service.ts #   Social activity feeds
      │    │    └── notification.service.ts # Toast notification system
      │    │
      │    ├── guards/                 # Functional route guards
      │    │    ├── auth.guard.ts      #   Protects authenticated routes
      │    │    └── guest.guard.ts     #   Redirects logged-in users
      │    │
      │    └── interceptors/           # Functional HTTP interceptors
      │         ├── auth.interceptor.ts    # Bearer token injection
      │         └── error.interceptor.ts   # Global error handling
      │
      ├── layouts/
      │    └── main-layout.component.ts    # App shell (header, nav, footer)
      │
      ├── shared/
      │    ├── components/
      │    │    ├── toast-container/    # Toast notification overlay
      │    │    ├── star-rating/        # Interactive star rating
      │    │    ├── pagination/         # Page navigation with ellipsis
      │    │    ├── loading-spinner/    # Configurable spinner
      │    │    └── empty-state/        # Empty state placeholder
      │    │
      │    └── pipes/
      │         ├── truncate.pipe.ts   # Text truncation
      │         └── time-ago.pipe.ts   # Relative time display
      │
      └── features/
           ├── auth/pages/
           │    ├── login/             # Login with ReactiveFormsModule
           │    └── register/          # Registration form
           │
           ├── books/pages/
           │    ├── book-list/         # Book discovery + trending
           │    ├── book-detail/       # Detail view + reviews
           │    └── book-search/       # Debounced live search
           │
           ├── bookshelves/pages/
           │    ├── bookshelf-list/    # User's bookshelves
           │    └── bookshelf-detail/  # Bookshelf contents
           │
           ├── reviews/pages/
           │    └── my-reviews/        # User's review management
           │
           ├── users/pages/
           │    ├── user-profile/      # Other user's profile + follow
           │    └── my-profile/        # Own profile editing
           │
           └── activity/pages/
                └── activity-feed/     # Personal & public activity feeds
```

---

## Application Features

| Feature                 | Description                                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| **Book Discovery**      | Browse all books, view trending titles, highest-rated, and most reviewed                        |
| **Live Search**         | Debounced real-time book search with RxJS (`debounceTime`, `distinctUntilChanged`, `switchMap`) |
| **Authentication**      | JWT-based login/register with `localStorage` persistence and signal-driven auth state           |
| **Bookshelves**         | Create and manage personal book collections with privacy levels (Public / Friends / Private)    |
| **Reviews & Ratings**   | Write star-rated reviews with spoiler tags, like/unlike reviews from other users                |
| **Social Profiles**     | View user profiles, follow/unfollow readers, discover mutual followers                          |
| **Activity Feed**       | Personal feed (followed users) and public feed with typed activity events                       |
| **Toast Notifications** | Global notification system with auto-dismiss for success, error, warning, and info messages     |

---

## Tech Stack

| Layer                    | Technology                                                  |
| ------------------------ | ----------------------------------------------------------- |
| **Framework**            | Angular 21.2.0                                              |
| **Language**             | TypeScript 5.9.2                                            |
| **Styling**              | Tailwind CSS 4.2 with custom design tokens via `@theme`     |
| **Build System**         | Angular CLI 21.2.2 + esbuild (`@angular/build:application`) |
| **Testing**              | Vitest 4.0 + jsdom (`@angular/build:unit-test`)             |
| **Code Formatting**      | Prettier 3.8                                                |
| **Runtime**              | Node.js 22                                                  |
| **Package Manager**      | Yarn 1.22                                                   |
| **Reactive Programming** | RxJS 7.8 + Angular Signals                                  |

---

## Getting Started

### Prerequisites

- **Node.js 22** (see `.nvmrc`)
- **Yarn** package manager
- **Angular CLI** 21.2+

### Installation

```bash
# Clone the repository
git clone git@github.com:RaulDevGhost/bookshelf-frontend.git
cd bookshelf-frontend

# Install dependencies
yarn install
```

### Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The app auto-reloads on file changes.

### Build

```bash
ng build
```

Production artifacts are output to the `dist/` directory.

### Run Tests

```bash
ng test
```

Runs unit tests with Vitest.

---

## Backend API

This frontend connects to a REST API backend:

| Environment | Base URL                    |
| ----------- | --------------------------- |
| Development | `http://localhost:8080/api` |
| Production  | `/api` (same-origin)        |

---

## Route Map

| Route              | Access        | Description            |
| ------------------ | ------------- | ---------------------- |
| `/`                | Public        | Home / Book discovery  |
| `/books`           | Public        | All books listing      |
| `/books/search`    | Public        | Live book search       |
| `/books/:id`       | Public        | Book detail + reviews  |
| `/auth/login`      | Guest only    | Login page             |
| `/auth/register`   | Guest only    | Registration page      |
| `/profile`         | Authenticated | Own profile management |
| `/users/:id`       | Authenticated | Other user's profile   |
| `/bookshelves`     | Authenticated | Personal bookshelves   |
| `/bookshelves/:id` | Authenticated | Bookshelf detail       |
| `/reviews`         | Authenticated | My reviews             |
| `/feed`            | Authenticated | Social activity feed   |

---

## License

This project is for training and educational purposes.
