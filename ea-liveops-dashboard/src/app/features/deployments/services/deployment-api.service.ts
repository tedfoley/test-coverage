import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IDeployment, IRolloutConfig } from '../models/deployment.models';
import { MOCK_DEPLOYMENTS } from '../../../mocks/mock-deployments';

@Injectable({
  providedIn: 'root'
})
export class DeploymentApiService {
  private deploymentsSubject = new BehaviorSubject<IDeployment[]>(MOCK_DEPLOYMENTS);
  deployments$ = this.deploymentsSubject.asObservable();

  getDeployments(filters?: { gameTitle?: string; status?: string; platform?: string }): Observable<IDeployment[]> {
    let filtered = [...this.deploymentsSubject.value];
    if (filters?.gameTitle) filtered = filtered.filter(d => d.gameTitle === filters.gameTitle);
    if (filters?.status) filtered = filtered.filter(d => d.status === filters.status);
    if (filters?.platform) filtered = filtered.filter(d => d.platform === filters.platform);
    return of(filtered).pipe(delay(300));
  }

  getDeploymentById(id: string): Observable<IDeployment | undefined> {
    return of(this.deploymentsSubject.value.find(d => d.id === id)).pipe(delay(200));
  }

  createDeployment(deployment: Partial<IDeployment>): Observable<IDeployment> {
    const newDeployment: IDeployment = {
      id: 'deploy-' + Date.now(),
      version: deployment.version ?? '0.0.0',
      gameTitle: deployment.gameTitle ?? '',
      platform: deployment.platform ?? 'PC',
      environment: deployment.environment ?? 'staging',
      status: 'pending',
      startedAt: new Date(),
      initiatedBy: 'admin@ea.com',
      rolloutPercentage: 0,
      stages: [
        { name: 'Build', status: 'pending' },
        { name: 'Unit Tests', status: 'pending' },
        { name: 'QA', status: 'pending' },
        { name: 'Staging', status: 'pending' },
        { name: 'Canary', status: 'pending' },
        { name: 'Production', status: 'pending' }
      ],
      approvals: [],
      releaseNotes: deployment.releaseNotes ?? [],
      isHotfix: deployment.isHotfix ?? false,
      targetRegions: deployment.targetRegions ?? ['NA', 'EU', 'APAC']
    };
    const deployments = [newDeployment, ...this.deploymentsSubject.value];
    this.deploymentsSubject.next(deployments);
    return of(newDeployment).pipe(delay(400));
  }

  updateRollout(deploymentId: string, config: Partial<IRolloutConfig>): Observable<IDeployment> {
    const deployments = this.deploymentsSubject.value.map(d => {
      if (d.id === deploymentId) {
        return { ...d, rolloutPercentage: config.percentage ?? d.rolloutPercentage, status: 'rolling' as const };
      }
      return d;
    });
    this.deploymentsSubject.next(deployments);
    return of(deployments.find(d => d.id === deploymentId)!).pipe(delay(300));
  }

  rollback(deploymentId: string): Observable<IDeployment> {
    const deployments = this.deploymentsSubject.value.map(d => {
      if (d.id === deploymentId) {
        return { ...d, status: 'rolled-back' as const, completedAt: new Date() };
      }
      return d;
    });
    this.deploymentsSubject.next(deployments);
    return of(deployments.find(d => d.id === deploymentId)!).pipe(delay(300));
  }
}
