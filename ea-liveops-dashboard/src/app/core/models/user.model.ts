export type UserRole = 'admin' | 'producer' | 'analyst' | 'viewer';

export interface IUserSession {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
  studioId: string;
  studioName: string;
  avatarUrl: string;
  token: string;
  refreshToken: string;
  expiresAt: number;
  permissions: string[];
  lastLogin: Date;
}

export interface IAuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface ILoginCredentials {
  email: string;
  password: string;
  studioId?: string;
}
