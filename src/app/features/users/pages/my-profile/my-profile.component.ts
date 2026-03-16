import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { UserService } from '../../../../core/services/user.service';
import { UserResponse } from '../../../../models';

@Component({
  selector: 'app-my-profile',
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div>
      <h1 class="text-3xl font-bold text-text mb-8">My Profile</h1>

      @if (isLoading()) {
        <div class="flex justify-center py-12">
          <div class="text-text-muted">Loading profile...</div>
        </div>
      } @else if (user()) {
        <div class="bg-white rounded-2xl shadow-sm p-8">
          <!-- Profile Header -->
          <div class="flex items-center gap-6 mb-8">
            <div class="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              @if (user()!.profilePictureUrl) {
                <img
                  [src]="user()!.profilePictureUrl"
                  [alt]="user()!.username"
                  class="w-full h-full object-cover rounded-full"
                />
              } @else {
                <span class="text-primary text-2xl font-bold">
                  {{ user()!.username.charAt(0).toUpperCase() }}
                </span>
              }
            </div>
            <div>
              <h2 class="text-xl font-semibold text-text">
                {{ user()!.fullName || user()!.username }}
              </h2>
              <p class="text-text-muted">&#64;{{ user()!.username }}</p>
              <p class="text-text-muted text-sm">{{ user()!.email }}</p>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div class="bg-surface-dark rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-primary">{{ user()!.followersCount }}</div>
              <div class="text-text-muted text-sm">Followers</div>
            </div>
            <div class="bg-surface-dark rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-primary">{{ user()!.followingCount }}</div>
              <div class="text-text-muted text-sm">Following</div>
            </div>
          </div>

          <!-- Edit Form -->
          @if (isEditing()) {
            <form [formGroup]="editForm" (ngSubmit)="onSave()" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-text mb-1">Full Name</label>
                <input
                  type="text"
                  formControlName="fullName"
                  class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-text mb-1">Bio</label>
                <textarea
                  formControlName="bio"
                  rows="3"
                  class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-text mb-1">Profile Picture URL</label>
                <input
                  type="url"
                  formControlName="profilePictureUrl"
                  class="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div class="flex gap-3">
                <button
                  type="submit"
                  class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  (click)="isEditing.set(false)"
                  class="px-6 py-2 bg-surface-dark text-text rounded-lg hover:bg-border transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          } @else {
            <div>
              @if (user()!.bio) {
                <p class="text-text mb-4">{{ user()!.bio }}</p>
              }
              <button
                (click)="startEditing()"
                class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors cursor-pointer"
              >
                Edit Profile
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class MyProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly userService = inject(UserService);

  readonly user = signal<UserResponse | null>(null);
  readonly isLoading = signal(true);
  readonly isEditing = signal(false);

  editForm: FormGroup = this.fb.group({
    fullName: [''],
    bio: [''],
    profilePictureUrl: [''],
  });

  ngOnInit(): void {
    this.userService.getMe().subscribe({
      next: (user) => {
        this.user.set(user);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  startEditing(): void {
    const u = this.user();
    if (u) {
      this.editForm.patchValue({
        fullName: u.fullName || '',
        bio: u.bio || '',
        profilePictureUrl: u.profilePictureUrl || '',
      });
      this.isEditing.set(true);
    }
  }

  onSave(): void {
    const u = this.user();
    if (!u) return;

    this.userService.update(u.id, this.editForm.value).subscribe({
      next: (updated) => {
        this.user.set(updated);
        this.isEditing.set(false);
      },
    });
  }
}
