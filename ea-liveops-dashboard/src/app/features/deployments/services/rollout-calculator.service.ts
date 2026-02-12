import { Injectable } from '@angular/core';
import { IRolloutConfig } from '../models/deployment.models';

export interface IRolloutPlan {
  steps: { percentage: number; regions: string[]; estimatedTime: number }[];
  totalEstimatedTime: number;
  totalUsers: number;
}

const REGION_USER_COUNTS: Record<string, number> = {
  'NA': 3200000,
  'EU': 2800000,
  'APAC': 1900000,
  'LATAM': 850000,
  'MEA': 420000
};

@Injectable({
  providedIn: 'root'
})
export class RolloutCalculatorService {

  computeRolloutPlan(config: IRolloutConfig, currentPercentage: number = 0): IRolloutPlan {
    const steps: { percentage: number; regions: string[]; estimatedTime: number }[] = [];
    const targetPercentage = config.percentage;

    if (config.strategy === 'canary') {
      steps.push({
        percentage: config.canaryPercentage,
        regions: [config.targetRegions[0] || 'NA'],
        estimatedTime: this.estimateStepTime(config.canaryPercentage)
      });

      const remaining = targetPercentage - config.canaryPercentage;
      const incrementSteps = Math.ceil(remaining / 25);
      let current = config.canaryPercentage;

      for (let i = 0; i < incrementSteps; i++) {
        current = Math.min(current + 25, targetPercentage);
        steps.push({
          percentage: current,
          regions: config.targetRegions,
          estimatedTime: this.estimateStepTime(25)
        });
      }
    } else if (config.strategy === 'geographic') {
      const perRegionPct = targetPercentage / config.targetRegions.length;
      let cumulative = currentPercentage;

      config.targetRegions.forEach(region => {
        cumulative += perRegionPct;
        steps.push({
          percentage: Math.min(cumulative, 100),
          regions: [region],
          estimatedTime: this.estimateStepTime(perRegionPct)
        });
      });
    } else {
      const increment = 10;
      let current = currentPercentage;
      while (current < targetPercentage) {
        current = Math.min(current + increment, targetPercentage);
        steps.push({
          percentage: current,
          regions: config.targetRegions,
          estimatedTime: this.estimateStepTime(increment)
        });
      }
    }

    const totalEstimatedTime = steps.reduce((sum, s) => sum + s.estimatedTime, 0);
    const totalUsers = this.computeAffectedUsers(config.targetRegions, targetPercentage);

    return { steps, totalEstimatedTime, totalUsers };
  }

  computeAffectedUsers(regions: string[], percentage: number): number {
    const totalRegionUsers = regions.reduce((sum, region) => {
      return sum + (REGION_USER_COUNTS[region] || 0);
    }, 0);
    return Math.round(totalRegionUsers * (percentage / 100));
  }

  computeGeographicDistribution(regions: string[]): { region: string; users: number; percentage: number }[] {
    const totalUsers = regions.reduce((sum, r) => sum + (REGION_USER_COUNTS[r] || 0), 0);
    return regions.map(region => {
      const users = REGION_USER_COUNTS[region] || 0;
      return {
        region,
        users,
        percentage: totalUsers > 0 ? (users / totalUsers) * 100 : 0
      };
    });
  }

  estimateTimeToCompletion(currentPercentage: number, targetPercentage: number, ratePerHour: number = 10): number {
    if (ratePerHour <= 0) return Infinity;
    const remaining = targetPercentage - currentPercentage;
    return Math.ceil(remaining / ratePerHour);
  }

  private estimateStepTime(percentageIncrement: number): number {
    const baseTimeMinutes = 15;
    return Math.ceil(baseTimeMinutes * (percentageIncrement / 10));
  }
}
