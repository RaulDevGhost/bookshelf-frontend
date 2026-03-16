import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  BookshelfRequest,
  BookshelfResponse,
  BookshelfBookRequest,
  BookshelfBookResponse,
  PaginatedResponse,
} from '../../models';

@Injectable({ providedIn: 'root' })
export class BookshelfService {
  private readonly apiUrl = `${environment.apiUrl}/bookshelves`;

  constructor(private readonly http: HttpClient) {}

  // ===== Bookshelf CRUD =====

  getAll(page = 0, size = 20): Observable<PaginatedResponse<BookshelfResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PaginatedResponse<BookshelfResponse>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<BookshelfResponse> {
    return this.http.get<BookshelfResponse>(`${this.apiUrl}/${id}`);
  }

  getByUserId(userId: number): Observable<BookshelfResponse[]> {
    return this.http.get<BookshelfResponse[]>(`${this.apiUrl}/user/${userId}`);
  }

  create(request: BookshelfRequest): Observable<BookshelfResponse> {
    return this.http.post<BookshelfResponse>(this.apiUrl, request);
  }

  update(id: number, request: BookshelfRequest): Observable<BookshelfResponse> {
    return this.http.put<BookshelfResponse>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ===== Bookshelf Books =====

  getBooks(bookshelfId: number): Observable<BookshelfBookResponse[]> {
    return this.http.get<BookshelfBookResponse[]>(`${this.apiUrl}/${bookshelfId}/books`);
  }

  addBook(bookshelfId: number, request: BookshelfBookRequest): Observable<BookshelfBookResponse> {
    return this.http.post<BookshelfBookResponse>(`${this.apiUrl}/${bookshelfId}/books`, request);
  }

  removeBook(bookshelfId: number, bookId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${bookshelfId}/books/${bookId}`);
  }

  reorderBook(
    bookshelfId: number,
    bookId: number,
    position: number,
  ): Observable<BookshelfBookResponse> {
    return this.http.put<BookshelfBookResponse>(
      `${this.apiUrl}/${bookshelfId}/books/${bookId}/position`,
      { position },
    );
  }
}
