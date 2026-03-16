import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ReviewRequest,
  ReviewUpdateRequest,
  ReviewResponse,
  ReviewLikeResponse,
  PaginatedResponse,
} from '../../models';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private readonly apiUrl = `${environment.apiUrl}/reviews`;

  constructor(private readonly http: HttpClient) {}

  // ===== Review CRUD =====

  create(request: ReviewRequest): Observable<ReviewResponse> {
    return this.http.post<ReviewResponse>(this.apiUrl, request);
  }

  getById(id: number): Observable<ReviewResponse> {
    return this.http.get<ReviewResponse>(`${this.apiUrl}/${id}`);
  }

  update(id: number, request: ReviewUpdateRequest): Observable<ReviewResponse> {
    return this.http.put<ReviewResponse>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ===== Queries =====

  getByBook(bookId: number, page = 0, size = 20): Observable<PaginatedResponse<ReviewResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ReviewResponse>>(`${this.apiUrl}/book/${bookId}`, {
      params,
    });
  }

  getByUser(userId: number, page = 0, size = 20): Observable<PaginatedResponse<ReviewResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ReviewResponse>>(`${this.apiUrl}/user/${userId}`, {
      params,
    });
  }

  getRecent(page = 0, size = 20): Observable<PaginatedResponse<ReviewResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ReviewResponse>>(`${this.apiUrl}/recent`, { params });
  }

  getPopular(page = 0, size = 20): Observable<PaginatedResponse<ReviewResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<ReviewResponse>>(`${this.apiUrl}/popular`, { params });
  }

  // ===== Likes =====

  likeReview(reviewId: number): Observable<ReviewLikeResponse> {
    return this.http.post<ReviewLikeResponse>(`${this.apiUrl}/${reviewId}/likes`, {});
  }

  unlikeReview(reviewId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${reviewId}/likes`);
  }

  toggleLike(reviewId: number): Observable<ReviewLikeResponse> {
    return this.http.post<ReviewLikeResponse>(`${this.apiUrl}/${reviewId}/likes/toggle`, {});
  }

  getLikes(reviewId: number): Observable<ReviewLikeResponse[]> {
    return this.http.get<ReviewLikeResponse[]>(`${this.apiUrl}/${reviewId}/likes`);
  }
}
