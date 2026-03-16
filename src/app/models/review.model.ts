export interface ReviewRequest {
  bookId: number;
  rating: number;
  title?: string;
  content?: string;
  containsSpoilers?: boolean;
}

export interface ReviewUpdateRequest {
  rating?: number;
  title?: string;
  content?: string;
  containsSpoilers?: boolean;
}

export interface ReviewResponse {
  id: number;
  userId: number;
  username: string;
  userProfilePicture?: string;
  bookId: number;
  bookTitle: string;
  bookAuthor: string;
  bookCoverImage?: string;
  rating: number;
  title?: string;
  content?: string;
  containsSpoilers: boolean;
  likesCount: number;
}

export interface ReviewLikeRequest {
  reviewId: number;
}

export interface ReviewLikeResponse {
  id: number;
  userId: number;
  username: string;
  userProfilePicture?: string;
  reviewId: number;
}
