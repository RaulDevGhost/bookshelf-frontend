import { BookSource } from './enums';

export interface BookRequest {
  title: string;
  author: string;
  isbn?: string;
  publicationDate?: string;
  publisher?: string;
  pageCount?: number;
  language?: string;
  description?: string;
  coverImageUrl?: string;
  genres?: string[];
}

export interface BookResponse {
  id: number;
  title: string;
  author: string;
  isbn?: string;
  googleBooksId?: string;
  openLibraryId?: string;
  coverUrl?: string;
  description?: string;
  publishedYear?: number;
  genre?: string;
  pageCount?: number;
  averageRating?: number;
  publisher?: string;
  language?: string;
  source?: BookSource;
  isVerified?: boolean;
}

export interface BookSummaryResponse {
  id: number;
  title: string;
  author: string;
  coverImageUrl?: string;
  averageRating?: number;
  reviewCount?: number;
}
