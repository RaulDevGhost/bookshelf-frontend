import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  UserResponse,
  UserProfileResponse,
  UserUpdateRequest,
  UserFollowResponse,
  UserFollowStats,
  PaginatedResponse,
} from '../../models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  constructor(private readonly http: HttpClient) {}

  getMe(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/me`);
  }

  getById(id: number): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(`${this.apiUrl}/${id}`);
  }

  getByUsername(username: string): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(`${this.apiUrl}/username/${username}`);
  }

  update(id: number, request: UserUpdateRequest): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.apiUrl}/${id}`, request);
  }

  updatePrivacy(id: number, privacySettings: Record<string, unknown>): Observable<UserResponse> {
    return this.http.patch<UserResponse>(`${this.apiUrl}/${id}/privacy`, privacySettings);
  }

  changePassword(
    id: number,
    passwordData: { currentPassword: string; newPassword: string },
  ): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${id}/change-password`, passwordData);
  }

  search(query: string, page = 0, size = 20): Observable<PaginatedResponse<UserResponse>> {
    const params = new HttpParams().set('query', query).set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<UserResponse>>(`${this.apiUrl}/search`, { params });
  }

  follow(id: number): Observable<UserFollowResponse> {
    return this.http.post<UserFollowResponse>(`${this.apiUrl}/${id}/follow`, {});
  }

  unfollow(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}/follow`);
  }

  getFollowStatus(id: number): Observable<UserFollowStats> {
    return this.http.get<UserFollowStats>(`${this.apiUrl}/${id}/follow/status`);
  }

  getFollowing(id: number, page = 0, size = 20): Observable<PaginatedResponse<UserResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<UserResponse>>(`${this.apiUrl}/${id}/following`, {
      params,
    });
  }

  getFollowers(id: number, page = 0, size = 20): Observable<PaginatedResponse<UserResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<UserResponse>>(`${this.apiUrl}/${id}/followers`, {
      params,
    });
  }

  getStats(id: number): Observable<UserFollowStats> {
    return this.http.get<UserFollowStats>(`${this.apiUrl}/${id}/stats`);
  }

  getMutualFollowers(id: number): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}/${id}/mutual-followers`);
  }

  getSuggestions(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}/suggestions`);
  }

  getActive(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}/active`);
  }
}
