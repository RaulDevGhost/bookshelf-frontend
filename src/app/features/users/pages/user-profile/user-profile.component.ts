import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { AuthService } from '../../../../core/services/auth.service';
import { UserProfileResponse, UserFollowStats } from '../../../../models';

@Component({
  selector: 'app-user-profile',
  imports: [],
  template: `
    <div>
      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading profile...</div>
        </div>
      } @else if (user()) {
        <div class="bg-white rounded-2xl shadow-sm p-8">
          <div class="flex items-start gap-6">
            <!-- Avatar -->
            <div
              class="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center shrink-0"
            >
              @if (user()!.profilePictureUrl) {
                <img
                  [src]="user()!.profilePictureUrl"
                  [alt]="user()!.username"
                  class="w-full h-full object-cover rounded-full"
                />
              } @else {
                <span class="text-primary text-3xl font-bold">
                  {{ user()!.username.charAt(0).toUpperCase() }}
                </span>
              }
            </div>

            <!-- Info -->
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <div>
                  <h1 class="text-2xl font-bold text-text">
                    {{ user()!.fullName || user()!.username }}
                  </h1>
                  <p class="text-text-muted">&#64;{{ user()!.username }}</p>
                </div>
                @if (
                  authService.isAuthenticated() && authService.currentUser()?.userId !== user()!.id
                ) {
                  <button
                    (click)="toggleFollow()"
                    class="px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                    [class]="
                      followStats()?.isFollowing
                        ? 'bg-surface-dark text-text hover:bg-red-50 hover:text-danger'
                        : 'bg-primary text-white hover:bg-primary-dark'
                    "
                  >
                    {{ followStats()?.isFollowing ? 'Unfollow' : 'Follow' }}
                  </button>
                }
              </div>

              @if (user()!.bio) {
                <p class="text-text mt-3">{{ user()!.bio }}</p>
              }

              <div class="flex gap-6 mt-4 text-sm">
                <div>
                  <span class="font-semibold text-text">{{ user()!.followersCount }}</span>
                  <span class="text-text-muted ml-1">Followers</span>
                </div>
                <div>
                  <span class="font-semibold text-text">{{ user()!.followingCount }}</span>
                  <span class="text-text-muted ml-1">Following</span>
                </div>
                <div>
                  <span class="font-semibold text-text">{{ user()!.bookshelvesCount }}</span>
                  <span class="text-text-muted ml-1">Shelves</span>
                </div>
                <div>
                  <span class="font-semibold text-text">{{ user()!.reviewsCount }}</span>
                  <span class="text-text-muted ml-1">Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">User not found</p>
        </div>
      }
    </div>
  `,
})
export class UserProfileComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly userService = inject(UserService);
  readonly authService = inject(AuthService);

  readonly user = signal<UserProfileResponse | null>(null);
  readonly followStats = signal<UserFollowStats | null>(null);
  readonly isLoading = signal(true);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadUser(id);
      if (this.authService.isAuthenticated()) {
        this.loadFollowStats(id);
      }
    }
  }

  toggleFollow(): void {
    const userId = this.user()?.id;
    if (!userId) return;

    if (this.followStats()?.isFollowing) {
      this.userService.unfollow(userId).subscribe({
        next: () => this.loadFollowStats(userId),
      });
    } else {
      this.userService.follow(userId).subscribe({
        next: () => this.loadFollowStats(userId),
      });
    }
  }

  private loadUser(id: number): void {
    this.userService.getById(id).subscribe({
      next: (user) => {
        this.user.set(user);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  private loadFollowStats(id: number): void {
    this.userService.getFollowStatus(id).subscribe({
      next: (stats) => {
        this.followStats.set(stats);
      },
    });
  }
}
