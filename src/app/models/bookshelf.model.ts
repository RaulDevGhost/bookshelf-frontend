import { PrivacyLevel } from './enums';
import { BookResponse } from './book.model';

export interface BookshelfRequest {
  name: string;
  description?: string;
  privacy: PrivacyLevel;
}

export interface BookshelfResponse {
  id: number;
  userId: number;
  username: string;
  name: string;
  description?: string;
  privacy: PrivacyLevel;
  bookCount: number;
}

export interface BookshelfBookRequest {
  bookId: number;
  position?: number;
}

export interface BookshelfBookResponse {
  id: number;
  bookshelfId: number;
  bookshelfName: string;
  book: BookResponse;
  position: number;
  addedAt: string;
}
