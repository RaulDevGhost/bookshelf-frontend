export interface UserResponse {
  id: number;
  username: string;
  email: string;
  fullName: string;
  bio?: string;
  profilePictureUrl?: string;
  followersCount: number;
  followingCount: number;
  lastLoginAt?: string;
}

export interface UserProfileResponse {
  id: number;
  username: string;
  fullName: string;
  bio?: string;
  profilePictureUrl?: string;
  followersCount: number;
  followingCount: number;
  bookshelvesCount: number;
  reviewsCount: number;
}

export interface UserUpdateRequest {
  email?: string;
  fullName?: string;
  bio?: string;
  profilePictureUrl?: string;
}

export interface UserFollowRequest {
  followingId: number;
}

export interface UserFollowResponse {
  id: number;
  follower: UserResponse;
  following: UserResponse;
}

export interface UserFollowStats {
  userId: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
  isFollowedBy: boolean;
  isMutual: boolean;
}
