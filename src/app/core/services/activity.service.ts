import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ActivityFeedResponse, PaginatedResponse } from '../../models';

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly apiUrl = `${environment.apiUrl}/activity`;

  constructor(private readonly http: HttpClient) {}

  getFeed(page = 0, size = 20): Observable<PaginatedResponse<ActivityFeedResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ActivityFeedResponse>>(`${this.apiUrl}/feed`, {
      params,
    });
  }

  getPublicFeed(page = 0, size = 20): Observable<PaginatedResponse<ActivityFeedResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ActivityFeedResponse>>(`${this.apiUrl}/public`, {
      params,
    });
  }

  getUserActivity(
    userId: number,
    page = 0,
    size = 20,
  ): Observable<PaginatedResponse<ActivityFeedResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ActivityFeedResponse>>(`${this.apiUrl}/user/${userId}`, {
      params,
    });
  }
}
