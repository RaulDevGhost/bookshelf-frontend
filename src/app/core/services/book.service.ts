import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BookRequest, BookResponse, PaginatedResponse } from '../../models';

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly apiUrl = `${environment.apiUrl}/books`;

  constructor(private readonly http: HttpClient) {}

  getAll(page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<BookResponse> {
    return this.http.get<BookResponse>(`${this.apiUrl}/${id}`);
  }

  create(book: BookRequest): Observable<BookResponse> {
    return this.http.post<BookResponse>(this.apiUrl, book);
  }

  update(id: number, book: BookRequest): Observable<BookResponse> {
    return this.http.put<BookResponse>(`${this.apiUrl}/${id}`, book);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  search(query: string, page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('query', query).set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/search`, { params });
  }

  searchResults(query: string, page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('query', query).set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/search-results`, {
      params,
    });
  }

  advancedSearch(
    filters: {
      title?: string;
      author?: string;
      genre?: string;
      year?: number;
      rating?: number;
    },
    page = 0,
    size = 20,
  ): Observable<PaginatedResponse<BookResponse>> {
    let params = new HttpParams().set('page', page).set('size', size);

    if (filters.title) params = params.set('title', filters.title);
    if (filters.author) params = params.set('author', filters.author);
    if (filters.genre) params = params.set('genre', filters.genre);
    if (filters.year) params = params.set('year', filters.year);
    if (filters.rating) params = params.set('rating', filters.rating);

    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/advanced-search`, {
      params,
    });
  }

  getByGenre(genre: string, page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/genre/${genre}`, {
      params,
    });
  }

  getMostReviewed(page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/most-reviewed`, {
      params,
    });
  }

  getHighestRated(page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/highest-rated`, {
      params,
    });
  }

  getRecent(page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/recent`, { params });
  }

  getTrending(page = 0, size = 20): Observable<PaginatedResponse<BookResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookResponse>>(`${this.apiUrl}/trending`, { params });
  }

  verify(id: number): Observable<BookResponse> {
    return this.http.put<BookResponse>(`${this.apiUrl}/${id}/verify`, {});
  }

  checkIsbn(isbn: string): Observable<{ exists: boolean }> {
    return this.http.get<{ exists: boolean }>(`${this.apiUrl}/check-isbn/${isbn}`);
  }
}
