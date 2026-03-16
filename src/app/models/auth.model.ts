// ===== Auth =====

export interface LoginRequest {
  emailOrUsername: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
}

export interface UserRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
  bio?: string;
  profilePictureUrl?: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  userId: number;
  username: string;
  email: string;
  fullName: string;
  bio?: string;
  profilePictureUrl?: string;
}
