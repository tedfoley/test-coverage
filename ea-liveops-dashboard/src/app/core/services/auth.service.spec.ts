import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { ILoginCredentials } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should not be authenticated initially', () => {
    expect(service.isAuthenticated).toBeFalse();
  });

  it('should return null for currentUser when not logged in', () => {
    expect(service.currentUser).toBeNull();
  });

  it('should login successfully with valid credentials', (done) => {
    const credentials: ILoginCredentials = { email: 'admin@ea.com', password: 'password123' };
    service.login(credentials).subscribe(session => {
      expect(session).toBeTruthy();
      expect(session.email).toBe('admin@ea.com');
      expect(session.role).toBe('admin');
      expect(session.displayName).toBe('Sarah Chen');
      done();
    });
  });

  it('should reject invalid credentials', (done) => {
    const credentials: ILoginCredentials = { email: 'admin@ea.com', password: 'wrongpassword' };
    service.login(credentials).subscribe({
      error: (err) => {
        expect(err.message).toBe('Invalid email or password');
        done();
      }
    });
  });

  it('should check roles correctly', (done) => {
    const credentials: ILoginCredentials = { email: 'admin@ea.com', password: 'password123' };
    service.login(credentials).subscribe(() => {
      expect(service.hasRole('admin')).toBeTrue();
      expect(service.hasRole('viewer')).toBeTrue();
      done();
    });
  });

  it('should check permissions correctly', (done) => {
    const credentials: ILoginCredentials = { email: 'analyst@ea.com', password: 'password123' };
    service.login(credentials).subscribe(() => {
      expect(service.hasPermission('read')).toBeTrue();
      expect(service.hasPermission('write')).toBeFalse();
      done();
    });
  });

  it('should logout and clear session', (done) => {
    const credentials: ILoginCredentials = { email: 'admin@ea.com', password: 'password123' };
    service.login(credentials).subscribe(() => {
      service.logout();
      expect(service.currentUser).toBeNull();
      expect(service.isAuthenticated).toBeFalse();
      done();
    });
  });

  it('should store session in localStorage', (done) => {
    const credentials: ILoginCredentials = { email: 'admin@ea.com', password: 'password123' };
    service.login(credentials).subscribe(() => {
      const stored = localStorage.getItem('ea_liveops_session');
      expect(stored).toBeTruthy();
      const parsed = JSON.parse(stored!);
      expect(parsed.email).toBe('admin@ea.com');
      done();
    });
  });
});
