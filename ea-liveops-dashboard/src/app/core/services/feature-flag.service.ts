import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { IFeatureFlag } from '../models/notification.model';

const DEFAULT_FLAGS: IFeatureFlag[] = [
  { id: 'ff-001', name: 'player-analytics', description: 'Player Analytics Module', enabled: true, studioId: 'studio-ea-sports', gameTitle: 'EA SPORTS FC 26', createdAt: new Date('2025-01-15'), updatedAt: new Date('2025-06-01'), createdBy: 'admin@ea.com' },
  { id: 'ff-002', name: 'live-events', description: 'Live Events Manager', enabled: true, studioId: 'studio-ea-sports', gameTitle: 'Madden NFL 26', createdAt: new Date('2025-02-10'), updatedAt: new Date('2025-05-20'), createdBy: 'admin@ea.com' },
  { id: 'ff-003', name: 'economy-monitor', description: 'Economy Monitor Dashboard', enabled: true, studioId: 'studio-ea-sports', gameTitle: 'EA SPORTS FC 26', createdAt: new Date('2025-03-01'), updatedAt: new Date('2025-07-15'), createdBy: 'producer@ea.com' },
  { id: 'ff-004', name: 'deployment-tracker', description: 'Deployment Tracker', enabled: true, studioId: 'studio-dice', gameTitle: 'Battlefield 2042', createdAt: new Date('2025-01-20'), updatedAt: new Date('2025-08-10'), createdBy: 'admin@ea.com' },
  { id: 'ff-005', name: 'qa-automation', description: 'QA Automation Dashboard', enabled: false, studioId: 'studio-respawn', gameTitle: 'Apex Legends', createdAt: new Date('2025-04-05'), updatedAt: new Date('2025-09-01'), createdBy: 'admin@ea.com' },
  { id: 'ff-006', name: 'studio-settings', description: 'Studio Settings Panel', enabled: true, studioId: 'studio-ea-sports', gameTitle: 'The Sims 5', createdAt: new Date('2025-05-12'), updatedAt: new Date('2025-10-01'), createdBy: 'admin@ea.com' },
  { id: 'ff-007', name: 'advanced-cohorts', description: 'Advanced Cohort Analysis', enabled: false, studioId: 'studio-ea-sports', gameTitle: 'EA SPORTS College Football 26', createdAt: new Date('2025-06-20'), updatedAt: new Date('2025-11-01'), createdBy: 'analyst@ea.com' },
];

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagService {
  private flagsSubject = new BehaviorSubject<IFeatureFlag[]>(DEFAULT_FLAGS);
  flags$ = this.flagsSubject.asObservable();

  isEnabled(flagName: string, gameTitle?: string): boolean {
    const flags = this.flagsSubject.value;
    const flag = flags.find(f => {
      if (gameTitle) {
        return f.name === flagName && f.gameTitle === gameTitle;
      }
      return f.name === flagName;
    });
    return flag?.enabled ?? false;
  }

  isModuleEnabled(moduleName: string): boolean {
    return this.isEnabled(moduleName);
  }

  getFlag(flagId: string): IFeatureFlag | undefined {
    return this.flagsSubject.value.find(f => f.id === flagId);
  }

  getFlagsForGame(gameTitle: string): IFeatureFlag[] {
    return this.flagsSubject.value.filter(f => f.gameTitle === gameTitle);
  }

  updateFlag(flagId: string, enabled: boolean): Observable<IFeatureFlag> {
    const flags = this.flagsSubject.value.map(f => {
      if (f.id === flagId) {
        return { ...f, enabled, updatedAt: new Date() };
      }
      return f;
    });
    this.flagsSubject.next(flags);
    const updated = flags.find(f => f.id === flagId)!;
    return of(updated);
  }

  getAllFlags(): IFeatureFlag[] {
    return this.flagsSubject.value;
  }
}
