import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivityService } from '../../../../core/services/activity.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ActivityFeedResponse, ActivityType } from '../../../../models';

@Component({
  selector: 'app-activity-feed',
  imports: [RouterLink, DatePipe],
  template: `
    <div>
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-text">Activity Feed</h1>
        <div class="flex gap-2">
          <button
            (click)="setTab('personal')"
            class="px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
            [class]="
              activeTab() === 'personal'
                ? 'bg-primary text-white'
                : 'bg-surface-dark text-text hover:bg-border'
            "
          >
            My Feed
          </button>
          <button
            (click)="setTab('public')"
            class="px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
            [class]="
              activeTab() === 'public'
                ? 'bg-primary text-white'
                : 'bg-surface-dark text-text hover:bg-border'
            "
          >
            Public
          </button>
        </div>
      </div>

      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading activity...</div>
        </div>
      } @else if (activities().length === 0) {
        <div class="text-center py-12">
          <p class="text-text-muted text-lg">No activity yet</p>
          <p class="text-text-muted text-sm mt-2">
            Follow users and explore books to see activity here
          </p>
        </div>
      } @else {
        <div class="space-y-3">
          @for (activity of activities(); track activity.id) {
            <div class="bg-white rounded-xl p-5 shadow-sm">
              <div class="flex items-start gap-4">
                <!-- User Avatar -->
                <div
                  class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0"
                >
                  @if (activity.userProfilePicture) {
                    <img
                      [src]="activity.userProfilePicture"
                      [alt]="activity.username"
                      class="w-full h-full object-cover rounded-full"
                    />
                  } @else {
                    <span class="text-primary text-sm font-medium">
                      {{ activity.username.charAt(0).toUpperCase() }}
                    </span>
                  }
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <a
                      [routerLink]="['/users', activity.userId]"
                      class="font-medium text-text no-underline hover:text-primary text-sm"
                    >
                      {{ activity.username }}
                    </a>
                    <span class="text-text-muted text-xs">
                      {{ activity.createdAt | date: 'MMM d, y' }}
                    </span>
                  </div>

                  <p class="text-text text-sm mt-1">
                    <span
                      class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium mr-1"
                      [class]="getActivityBadgeClass(activity.activityType)"
                    >
                      {{ getActivityIcon(activity.activityType) }}
                      {{ getActivityLabel(activity.activityType) }}
                    </span>
                    {{ activity.description }}
                  </p>

                  @if (activity.targetTitle) {
                    <a
                      [routerLink]="getTargetLink(activity)"
                      class="inline-block mt-2 text-sm font-medium text-primary no-underline hover:underline"
                    >
                      {{ activity.targetTitle }}
                    </a>
                  }
                </div>

                @if (activity.targetImageUrl) {
                  <a
                    [routerLink]="getTargetLink(activity)"
                    class="w-12 h-18 bg-surface-dark rounded-lg shrink-0 overflow-hidden"
                  >
                    <img
                      [src]="activity.targetImageUrl"
                      [alt]="activity.targetTitle"
                      class="w-full h-full object-cover"
                    />
                  </a>
                }
              </div>
            </div>
          }
        </div>

        <!-- Load More -->
        @if (!isLastPage()) {
          <div class="flex justify-center mt-8">
            <button
              (click)="loadMore()"
              class="px-6 py-2 bg-surface-dark text-text rounded-lg hover:bg-border transition-colors cursor-pointer"
            >
              Load More
            </button>
          </div>
        }
      }
    </div>
  `,
})
export class ActivityFeedComponent implements OnInit {
  private readonly activityService = inject(ActivityService);
  private readonly authService = inject(AuthService);

  readonly activities = signal<ActivityFeedResponse[]>([]);
  readonly isLoading = signal(true);
  readonly isLastPage = signal(false);
  readonly activeTab = signal<'personal' | 'public'>('personal');

  private currentPage = 0;

  ngOnInit(): void {
    this.loadActivities();
  }

  setTab(tab: 'personal' | 'public'): void {
    this.activeTab.set(tab);
    this.currentPage = 0;
    this.activities.set([]);
    this.isLoading.set(true);
    this.loadActivities();
  }

  loadMore(): void {
    this.currentPage++;
    this.loadActivities(true);
  }

  getActivityIcon(type: ActivityType): string {
    const icons: Record<ActivityType, string> = {
      [ActivityType.STARTED_BOOK]: '\u{1F4D6}',
      [ActivityType.FINISHED_BOOK]: '\u2705',
      [ActivityType.POSTED_REVIEW]: '\u270D\uFE0F',
      [ActivityType.LIKED_REVIEW]: '\u2764\uFE0F',
      [ActivityType.FOLLOWED_USER]: '\u{1F465}',
      [ActivityType.CREATED_BOOKSHELF]: '\u{1F4DA}',
      [ActivityType.ADDED_TO_BOOKSHELF]: '\u2795',
    };
    return icons[type] || '';
  }

  getActivityLabel(type: ActivityType): string {
    const labels: Record<ActivityType, string> = {
      [ActivityType.STARTED_BOOK]: 'Started',
      [ActivityType.FINISHED_BOOK]: 'Finished',
      [ActivityType.POSTED_REVIEW]: 'Reviewed',
      [ActivityType.LIKED_REVIEW]: 'Liked',
      [ActivityType.FOLLOWED_USER]: 'Followed',
      [ActivityType.CREATED_BOOKSHELF]: 'Created',
      [ActivityType.ADDED_TO_BOOKSHELF]: 'Added',
    };
    return labels[type] || type;
  }

  getActivityBadgeClass(type: ActivityType): string {
    switch (type) {
      case ActivityType.FINISHED_BOOK:
        return 'bg-green-50 text-success';
      case ActivityType.POSTED_REVIEW:
        return 'bg-amber-50 text-accent';
      case ActivityType.LIKED_REVIEW:
        return 'bg-red-50 text-danger';
      case ActivityType.FOLLOWED_USER:
        return 'bg-blue-50 text-secondary';
      default:
        return 'bg-gray-100 text-text-muted';
    }
  }

  getTargetLink(activity: ActivityFeedResponse): string[] {
    switch (activity.activityType) {
      case ActivityType.STARTED_BOOK:
      case ActivityType.FINISHED_BOOK:
        return ['/books', String(activity.targetId)];
      case ActivityType.POSTED_REVIEW:
      case ActivityType.LIKED_REVIEW:
        return ['/books', String(activity.targetId)];
      case ActivityType.FOLLOWED_USER:
        return ['/users', String(activity.targetId)];
      case ActivityType.CREATED_BOOKSHELF:
      case ActivityType.ADDED_TO_BOOKSHELF:
        return ['/bookshelves', String(activity.targetId)];
      default:
        return ['/'];
    }
  }

  private loadActivities(append = false): void {
    const source$ =
      this.activeTab() === 'personal'
        ? this.activityService.getFeed(this.currentPage, 15)
        : this.activityService.getPublicFeed(this.currentPage, 15);

    source$.subscribe({
      next: (response) => {
        if (append) {
          this.activities.update((prev) => [...prev, ...response.content]);
        } else {
          this.activities.set(response.content);
        }
        this.isLastPage.set(response.last);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
