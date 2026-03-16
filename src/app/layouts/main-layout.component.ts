import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex flex-col">
      <!-- Header -->
      <header class="bg-white border-b border-border sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <a routerLink="/" class="flex items-center gap-2 no-underline">
              <span class="text-2xl font-bold text-primary">Bookshelf</span>
            </a>

            <!-- Navigation -->
            <nav class="hidden md:flex items-center gap-6">
              <a
                routerLink="/books"
                routerLinkActive="text-primary font-semibold"
                class="text-text-muted hover:text-text transition-colors no-underline"
              >
                Books
              </a>
              @if (authService.isAuthenticated()) {
                <a
                  routerLink="/bookshelves"
                  routerLinkActive="text-primary font-semibold"
                  class="text-text-muted hover:text-text transition-colors no-underline"
                >
                  My Shelves
                </a>
                <a
                  routerLink="/reviews"
                  routerLinkActive="text-primary font-semibold"
                  class="text-text-muted hover:text-text transition-colors no-underline"
                >
                  Reviews
                </a>
                <a
                  routerLink="/feed"
                  routerLinkActive="text-primary font-semibold"
                  class="text-text-muted hover:text-text transition-colors no-underline"
                >
                  Feed
                </a>
                <a
                  routerLink="/profile"
                  routerLinkActive="text-primary font-semibold"
                  class="text-text-muted hover:text-text transition-colors no-underline"
                >
                  Profile
                </a>
              }
            </nav>

            <!-- Auth Actions -->
            <div class="flex items-center gap-4">
              @if (authService.isAuthenticated()) {
                <span class="text-sm text-text-muted">
                  {{ authService.currentUser()?.username }}
                </span>
                <button
                  (click)="logout()"
                  class="px-4 py-2 text-sm text-danger hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  Logout
                </button>
              } @else {
                <a
                  routerLink="/auth/login"
                  class="px-4 py-2 text-sm text-primary hover:bg-primary/5 rounded-lg transition-colors no-underline"
                >
                  Login
                </a>
                <a
                  routerLink="/auth/register"
                  class="px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors no-underline"
                >
                  Register
                </a>
              }
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <router-outlet />
        </div>
      </main>

      <!-- Footer -->
      <footer class="bg-white border-t border-border py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p class="text-center text-sm text-text-muted">Bookshelf - A social reading platform</p>
        </div>
      </footer>
    </div>
  `,
})
export class MainLayoutComponent {
  readonly authService = inject(AuthService);

  logout(): void {
    this.authService.logout();
  }
}
