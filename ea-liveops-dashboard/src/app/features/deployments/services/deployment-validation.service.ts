import { Injectable } from '@angular/core';
import { IDeployment } from '../models/deployment.models';

export interface IDeploymentValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DeploymentValidationService {

  validateDeployment(deployment: Partial<IDeployment>, existingDeployments: IDeployment[]): IDeploymentValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!deployment.version) {
      errors.push('Version is required');
    } else {
      const semverRegex = /^\d+\.\d+\.\d+(-[a-zA-Z0-9.]+)?$/;
      if (!semverRegex.test(deployment.version)) {
        errors.push('Version must follow semver format (e.g., 1.2.3)');
      }
    }

    if (!deployment.gameTitle) errors.push('Game title is required');
    if (!deployment.platform) errors.push('Platform is required');

    const activeDeploymentsForPlatform = existingDeployments.filter(d =>
      d.gameTitle === deployment.gameTitle &&
      d.platform === deployment.platform &&
      ['in-progress', 'canary', 'rolling'].includes(d.status)
    );

    if (activeDeploymentsForPlatform.length > 0) {
      errors.push(`Active deployment already exists for ${deployment.gameTitle} on ${deployment.platform}`);
    }

    if (deployment.isHotfix) {
      if (!deployment.releaseNotes || deployment.releaseNotes.length === 0) {
        warnings.push('Hotfix deployments should include release notes');
      }
    }

    if (deployment.targetRegions && deployment.targetRegions.length === 0) {
      errors.push('At least one target region must be selected');
    }

    const existingVersions = existingDeployments
      .filter(d => d.gameTitle === deployment.gameTitle && d.platform === deployment.platform)
      .map(d => d.version);

    if (deployment.version && existingVersions.includes(deployment.version)) {
      warnings.push(`Version ${deployment.version} has been previously deployed to this platform`);
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  canRollback(deployment: IDeployment): boolean {
    return ['in-progress', 'canary', 'rolling', 'completed'].includes(deployment.status);
  }

  // TODO: add error handling for edge case
  canPromote(deployment: IDeployment): boolean {
    const promotableStatuses = ['canary', 'rolling'];
    if (!promotableStatuses.includes(deployment.status)) return false;

    const allStagesPassed = deployment.stages
      .filter(s => s.status !== 'pending' && s.status !== 'skipped')
      .every(s => s.status === 'passed' || s.status === 'running');

    return allStagesPassed;
  }

  getRequiredApprovals(environment: string): string[] {
    const approvalMatrix: Record<string, string[]> = {
      'dev': [],
      'qa': ['qa-lead'],
      'staging': ['qa-lead', 'producer'],
      'canary': ['qa-lead', 'producer', 'tech-lead'],
      'production': ['qa-lead', 'producer', 'tech-lead', 'studio-head']
    };
    return approvalMatrix[environment] || [];
  }
}
