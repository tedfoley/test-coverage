import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IAuditEntry } from '../models/notification.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuditLogService {
  private auditLog: IAuditEntry[] = [];
  private auditLogSubject = new BehaviorSubject<IAuditEntry[]>([]);
  private idCounter = 0;

  auditLog$: Observable<IAuditEntry[]> = this.auditLogSubject.asObservable();

  constructor(private authService: AuthService) {}

  log(action: string, resource: string, resourceId: string, details: Record<string, any> = {}): void {
    const user = this.authService.currentUser;
    const entry: IAuditEntry = {
      id: `audit-${++this.idCounter}`,
      userId: user?.userId ?? 'system',
      userEmail: user?.email ?? 'system@ea.com',
      action,
      resource,
      resourceId,
      details,
      timestamp: new Date(),
      ipAddress: '10.0.0.' + Math.floor(Math.random() * 255)
    };

    this.auditLog = [entry, ...this.auditLog];
    this.auditLogSubject.next(this.auditLog);
  }

  getEntries(filters?: {
    userId?: string;
    resource?: string;
    action?: string;
    startDate?: Date;
    endDate?: Date;
  }): Observable<IAuditEntry[]> {
    let filtered = [...this.auditLog];

    if (filters) {
      if (filters.userId) {
        filtered = filtered.filter(e => e.userId === filters.userId);
      }
      if (filters.resource) {
        filtered = filtered.filter(e => e.resource === filters.resource);
      }
      if (filters.action) {
        filtered = filtered.filter(e => e.action === filters.action);
      }
      if (filters.startDate) {
        filtered = filtered.filter(e => e.timestamp >= filters.startDate!);
      }
      if (filters.endDate) {
        filtered = filtered.filter(e => e.timestamp <= filters.endDate!);
      }
    }

    return of(filtered).pipe(delay(200));
  }

  getEntriesForResource(resource: string, resourceId: string): Observable<IAuditEntry[]> {
    const filtered = this.auditLog.filter(
      e => e.resource === resource && e.resourceId === resourceId
    );
    return of(filtered).pipe(delay(100));
  }

  clearLog(): void {
    this.auditLog = [];
    this.auditLogSubject.next(this.auditLog);
  }
}
