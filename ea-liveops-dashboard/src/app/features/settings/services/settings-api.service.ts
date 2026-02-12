import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IStudioSettings, IAuditEntry } from '../models/settings.models';

const DEFAULT_SETTINGS: IStudioSettings = {
  studioId: 'ea-sports-studio',
  studioName: 'EA Sports Studio',
  defaultTimezone: 'America/Los_Angeles',
  notificationEmail: 'liveops-alerts@ea.com',
  slackWebhookUrl: 'https://hooks.slack.com/services/T00000/B00000/XXXXX',
  maxConcurrentDeployments: 3,
  requireApprovalForProduction: true,
  autoRollbackEnabled: true,
  dataRetentionDays: 90
};

@Injectable({
  providedIn: 'root'
})
export class SettingsApiService {
  private settingsSubject = new BehaviorSubject<IStudioSettings>(DEFAULT_SETTINGS);
  settings$ = this.settingsSubject.asObservable();

  getSettings(): Observable<IStudioSettings> {
    return of(this.settingsSubject.value).pipe(delay(200));
  }

  updateSettings(settings: Partial<IStudioSettings>): Observable<IStudioSettings> {
    const updated = { ...this.settingsSubject.value, ...settings };
    this.settingsSubject.next(updated);
    return of(updated).pipe(delay(300));
  }

  getAuditLog(filters?: { userId?: string; action?: string; from?: Date; to?: Date }): Observable<IAuditEntry[]> {
    let entries: IAuditEntry[] = [
      { id: 'audit-1', userId: 'user-1', userEmail: 'admin@ea.com', action: 'UPDATE', resource: 'feature-flag', resourceId: 'ff-1', details: 'Enabled "New Matchmaking" for Apex Legends', timestamp: new Date('2026-02-11T10:30:00'), ipAddress: '10.0.1.50' },
      { id: 'audit-2', userId: 'user-2', userEmail: 'producer@ea.com', action: 'CREATE', resource: 'live-event', resourceId: 'evt-15', details: 'Created "Valentine\'s Day Special" event', timestamp: new Date('2026-02-11T09:15:00'), ipAddress: '10.0.1.72' },
      { id: 'audit-3', userId: 'user-1', userEmail: 'admin@ea.com', action: 'DEPLOY', resource: 'deployment', resourceId: 'deploy-8', details: 'Initiated v2.4.1 deployment to EA SPORTS FC 26 PC', timestamp: new Date('2026-02-10T16:45:00'), ipAddress: '10.0.1.50' },
      { id: 'audit-4', userId: 'user-3', userEmail: 'analyst@ea.com', action: 'EXPORT', resource: 'player-data', resourceId: 'export-22', details: 'Exported player analytics report for Madden NFL 26', timestamp: new Date('2026-02-10T14:20:00'), ipAddress: '10.0.2.15' },
      { id: 'audit-5', userId: 'user-1', userEmail: 'admin@ea.com', action: 'UPDATE', resource: 'settings', resourceId: 'ea-sports-studio', details: 'Updated max concurrent deployments from 2 to 3', timestamp: new Date('2026-02-10T11:00:00'), ipAddress: '10.0.1.50' },
      { id: 'audit-6', userId: 'user-4', userEmail: 'viewer@ea.com', action: 'VIEW', resource: 'economy-dashboard', resourceId: '', details: 'Accessed economy monitor for The Sims 5', timestamp: new Date('2026-02-10T08:30:00'), ipAddress: '10.0.3.42' },
      { id: 'audit-7', userId: 'user-2', userEmail: 'producer@ea.com', action: 'ROLLBACK', resource: 'deployment', resourceId: 'deploy-6', details: 'Rolled back v2.3.9 deployment for Battlefield 2042', timestamp: new Date('2026-02-09T22:10:00'), ipAddress: '10.0.1.72' },
      { id: 'audit-8', userId: 'user-1', userEmail: 'admin@ea.com', action: 'DELETE', resource: 'api-key', resourceId: 'key-3', details: 'Revoked API key "Legacy Integration"', timestamp: new Date('2026-02-09T15:45:00'), ipAddress: '10.0.1.50' },
    ];

    if (filters?.userId) entries = entries.filter(e => e.userId === filters.userId);
    if (filters?.action) entries = entries.filter(e => e.action === filters.action);

    return of(entries).pipe(delay(300));
  }
}
