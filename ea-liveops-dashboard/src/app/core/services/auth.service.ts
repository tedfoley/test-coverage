import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { IUserSession, ILoginCredentials, IAuthToken, UserRole } from '../models/user.model';

const MOCK_USERS: Record<string, IUserSession> = {
  'admin@ea.com': {
    userId: 'usr-001',
    email: 'admin@ea.com',
    displayName: 'Sarah Chen',
    role: 'admin',
    studioId: 'studio-ea-sports',
    studioName: 'EA SPORTS',
    avatarUrl: 'https://i.pravatar.cc/150?u=admin',
    token: 'mock-jwt-token-admin',
    refreshToken: 'mock-refresh-token-admin',
    expiresAt: Date.now() + 3600000,
    permissions: ['read', 'write', 'delete', 'admin'],
    lastLogin: new Date()
  },
  'producer@ea.com': {
    userId: 'usr-002',
    email: 'producer@ea.com',
    displayName: 'Marcus Johnson',
    role: 'producer',
    studioId: 'studio-dice',
    studioName: 'DICE',
    avatarUrl: 'https://i.pravatar.cc/150?u=producer',
    token: 'mock-jwt-token-producer',
    refreshToken: 'mock-refresh-token-producer',
    expiresAt: Date.now() + 3600000,
    permissions: ['read', 'write'],
    lastLogin: new Date()
  },
  'analyst@ea.com': {
    userId: 'usr-003',
    email: 'analyst@ea.com',
    displayName: 'Emily Rodriguez',
    role: 'analyst',
    studioId: 'studio-respawn',
    studioName: 'Respawn Entertainment',
    avatarUrl: 'https://i.pravatar.cc/150?u=analyst',
    token: 'mock-jwt-token-analyst',
    refreshToken: 'mock-refresh-token-analyst',
    expiresAt: Date.now() + 3600000,
    permissions: ['read'],
    lastLogin: new Date()
  }
};

const ROLE_HIERARCHY: Record<UserRole, number> = {
  'admin': 4,
  'producer': 3,
  'analyst': 2,
  'viewer': 1
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<IUserSession | null>(null);
  private tokenRefreshTimer: any;

  currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): IUserSession | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    const user = this.currentUser;
    return user !== null && user.expiresAt > Date.now();
  }

  get userRole(): UserRole | null {
    return this.currentUser?.role ?? null;
  }

  login(credentials: ILoginCredentials): Observable<IUserSession> {
    const user = MOCK_USERS[credentials.email];
    if (!user || credentials.password !== 'password123') {
      return throwError(() => new Error('Invalid email or password'));
    }

    const session: IUserSession = {
      ...user,
      expiresAt: Date.now() + 3600000,
      lastLogin: new Date()
    };

    return of(session).pipe(
      delay(800),
      tap(u => {
        this.currentUserSubject.next(u);
        this.storeSession(u);
        this.scheduleTokenRefresh(u);
      })
    );
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.clearSession();
    if (this.tokenRefreshTimer) {
      clearTimeout(this.tokenRefreshTimer);
    }
  }

  refreshToken(): Observable<IAuthToken> {
    const user = this.currentUser;
    if (!user) {
      return throwError(() => new Error('No active session'));
    }

    const newToken: IAuthToken = {
      accessToken: 'mock-jwt-refreshed-' + Date.now(),
      refreshToken: 'mock-refresh-' + Date.now(),
      expiresIn: 3600,
      tokenType: 'Bearer'
    };

    return of(newToken).pipe(
      delay(300),
      tap(token => {
        const updatedUser: IUserSession = {
          ...user,
          token: token.accessToken,
          refreshToken: token.refreshToken,
          expiresAt: Date.now() + token.expiresIn * 1000
        };
        this.currentUserSubject.next(updatedUser);
        this.storeSession(updatedUser);
      })
    );
  }

  hasRole(requiredRole: UserRole): boolean {
    const userRole = this.userRole;
    if (!userRole) return false;
    return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
  }

  hasPermission(permission: string): boolean {
    return this.currentUser?.permissions.includes(permission) ?? false;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  restoreSession(): boolean {
    try {
      const stored = localStorage.getItem('ea_liveops_session');
      if (stored) {
        const session: IUserSession = JSON.parse(stored);
        if (session.expiresAt > Date.now()) {
          this.currentUserSubject.next(session);
          this.scheduleTokenRefresh(session);
          return true;
        }
        this.clearSession();
      }
    } catch (e) {
      this.clearSession();
    }
    return false;
  }

  private storeSession(session: IUserSession): void {
    localStorage.setItem('ea_liveops_session', JSON.stringify(session));
  }

  private clearSession(): void {
    localStorage.removeItem('ea_liveops_session');
  }

  private scheduleTokenRefresh(session: IUserSession): void {
    if (this.tokenRefreshTimer) {
      clearTimeout(this.tokenRefreshTimer);
    }
    const refreshIn = (session.expiresAt - Date.now()) * 0.8;
    if (refreshIn > 0) {
      this.tokenRefreshTimer = setTimeout(() => {
        this.refreshToken().subscribe();
      }, refreshIn);
    }
  }
}
