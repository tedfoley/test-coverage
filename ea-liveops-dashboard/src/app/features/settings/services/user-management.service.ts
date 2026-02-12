import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IUserProfile } from '../models/settings.models';

const MOCK_USERS: IUserProfile[] = [
  { id: 'user-1', email: 'admin@ea.com', displayName: 'Sarah Chen', role: 'admin', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-11T08:00:00'), isActive: true, permissions: ['*'] },
  { id: 'user-2', email: 'producer@ea.com', displayName: 'Marcus Rodriguez', role: 'producer', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-11T09:30:00'), isActive: true, permissions: ['events.manage', 'deployments.create', 'analytics.view'] },
  { id: 'user-3', email: 'analyst@ea.com', displayName: 'Priya Sharma', role: 'analyst', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-10T14:00:00'), isActive: true, permissions: ['analytics.view', 'analytics.export', 'economy.view'] },
  { id: 'user-4', email: 'viewer@ea.com', displayName: 'James Wilson', role: 'viewer', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-10T08:00:00'), isActive: true, permissions: ['analytics.view', 'economy.view', 'deployments.view'] },
  { id: 'user-5', email: 'qa.lead@ea.com', displayName: 'Emily Tanaka', role: 'producer', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-09T16:00:00'), isActive: true, permissions: ['qa.manage', 'deployments.approve', 'analytics.view'] },
  { id: 'user-6', email: 'dev.ops@ea.com', displayName: 'Alex Petrov', role: 'admin', studioId: 'ea-sports-studio', lastLogin: new Date('2026-02-08T11:00:00'), isActive: false, permissions: ['deployments.manage', 'settings.manage'] },
];

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {
  private usersSubject = new BehaviorSubject<IUserProfile[]>(MOCK_USERS);
  users$ = this.usersSubject.asObservable();

  getUsers(): Observable<IUserProfile[]> {
    return of(this.usersSubject.value).pipe(delay(300));
  }

  getUserById(id: string): Observable<IUserProfile | undefined> {
    return of(this.usersSubject.value.find(u => u.id === id)).pipe(delay(200));
  }

  updateUserRole(userId: string, role: IUserProfile['role']): Observable<IUserProfile> {
    const users = this.usersSubject.value.map(u => {
      if (u.id === userId) return { ...u, role };
      return u;
    });
    this.usersSubject.next(users);
    return of(users.find(u => u.id === userId)!).pipe(delay(300));
  }

  toggleUserActive(userId: string): Observable<IUserProfile> {
    const users = this.usersSubject.value.map(u => {
      if (u.id === userId) return { ...u, isActive: !u.isActive };
      return u;
    });
    this.usersSubject.next(users);
    return of(users.find(u => u.id === userId)!).pipe(delay(200));
  }

  inviteUser(email: string, role: IUserProfile['role']): Observable<IUserProfile> {
    const newUser: IUserProfile = {
      id: 'user-' + Date.now(),
      email,
      displayName: email.split('@')[0],
      role,
      studioId: 'ea-sports-studio',
      lastLogin: new Date(),
      isActive: true,
      permissions: this.getDefaultPermissions(role)
    };
    this.usersSubject.next([...this.usersSubject.value, newUser]);
    return of(newUser).pipe(delay(300));
  }

  private getDefaultPermissions(role: IUserProfile['role']): string[] {
    switch (role) {
      case 'admin': return ['*'];
      case 'producer': return ['events.manage', 'deployments.create', 'analytics.view'];
      case 'analyst': return ['analytics.view', 'analytics.export', 'economy.view'];
      case 'viewer': return ['analytics.view'];
    }
  }
}
