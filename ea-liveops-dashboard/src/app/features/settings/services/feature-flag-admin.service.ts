import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IFeatureFlag } from '../models/settings.models';

const MOCK_FLAGS: IFeatureFlag[] = [
  { id: 'ff-1', name: 'New Matchmaking Algorithm', description: 'Uses skill-based matchmaking v3 with latency optimization', enabled: true, gameTitle: 'Apex Legends', percentage: 100, targetAudience: ['all'], createdBy: 'admin@ea.com', createdAt: new Date('2026-01-15'), updatedAt: new Date('2026-02-01') },
  { id: 'ff-2', name: 'Dynamic Difficulty Adjustment', description: 'AI-powered difficulty scaling based on player performance', enabled: false, gameTitle: 'EA SPORTS FC 26', percentage: 0, targetAudience: ['beta-testers'], createdBy: 'producer@ea.com', createdAt: new Date('2026-01-20'), updatedAt: new Date('2026-01-20') },
  { id: 'ff-3', name: 'Cross-Platform Marketplace', description: 'Allow marketplace transactions across PC/Console', enabled: true, gameTitle: 'EA SPORTS FC 26', percentage: 50, targetAudience: ['NA', 'EU'], createdBy: 'admin@ea.com', createdAt: new Date('2026-02-01'), updatedAt: new Date('2026-02-10') },
  { id: 'ff-4', name: 'Real-Time Voice Chat', description: 'In-game voice communication using WebRTC', enabled: true, gameTitle: 'Battlefield 2042', percentage: 100, targetAudience: ['all'], createdBy: 'producer@ea.com', createdAt: new Date('2025-12-01'), updatedAt: new Date('2026-01-15') },
  { id: 'ff-5', name: 'Build Mode Camera V2', description: 'Enhanced camera controls for build mode', enabled: false, gameTitle: 'The Sims 5', percentage: 25, targetAudience: ['beta-testers', 'creators'], createdBy: 'admin@ea.com', createdAt: new Date('2026-02-05'), updatedAt: new Date('2026-02-08') },
  { id: 'ff-6', name: 'Weekend XP Boost', description: 'Double XP during weekend events', enabled: true, gameTitle: 'Madden NFL 26', percentage: 100, targetAudience: ['all'], createdBy: 'producer@ea.com', createdAt: new Date('2026-01-10'), updatedAt: new Date('2026-02-11') },
  { id: 'ff-7', name: 'Photo Mode Filters', description: 'Advanced photo mode with AI-generated filters', enabled: true, gameTitle: 'Star Wars Jedi: Survivor', percentage: 75, targetAudience: ['NA', 'EU', 'APAC'], createdBy: 'admin@ea.com', createdAt: new Date('2026-01-25'), updatedAt: new Date('2026-02-03') },
];

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagAdminService {
  private flagsSubject = new BehaviorSubject<IFeatureFlag[]>(MOCK_FLAGS);
  flags$ = this.flagsSubject.asObservable();

  getFlags(gameTitle?: string): Observable<IFeatureFlag[]> {
    let flags = this.flagsSubject.value;
    if (gameTitle) flags = flags.filter(f => f.gameTitle === gameTitle);
    return of(flags).pipe(delay(200));
  }

  toggleFlag(flagId: string): Observable<IFeatureFlag> {
    const flags = this.flagsSubject.value.map(f => {
      if (f.id === flagId) return { ...f, enabled: !f.enabled, updatedAt: new Date() };
      return f;
    });
    this.flagsSubject.next(flags);
    return of(flags.find(f => f.id === flagId)!).pipe(delay(200));
  }

  updateFlagPercentage(flagId: string, percentage: number): Observable<IFeatureFlag> {
    const flags = this.flagsSubject.value.map(f => {
      if (f.id === flagId) return { ...f, percentage, updatedAt: new Date() };
      return f;
    });
    this.flagsSubject.next(flags);
    return of(flags.find(f => f.id === flagId)!).pipe(delay(200));
  }

  createFlag(flag: Partial<IFeatureFlag>): Observable<IFeatureFlag> {
    const newFlag: IFeatureFlag = {
      id: 'ff-' + Date.now(),
      name: flag.name ?? '',
      description: flag.description ?? '',
      enabled: false,
      gameTitle: flag.gameTitle ?? '',
      percentage: 0,
      targetAudience: flag.targetAudience ?? ['all'],
      createdBy: 'admin@ea.com',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.flagsSubject.next([...this.flagsSubject.value, newFlag]);
    return of(newFlag).pipe(delay(300));
  }
}
