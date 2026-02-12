import { TestBed } from '@angular/core/testing';
import { RolloutCalculatorService } from './rollout-calculator.service';
import { IRolloutConfig } from '../models/deployment.models';

describe('RolloutCalculatorService', () => {
  let service: RolloutCalculatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RolloutCalculatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  function makeConfig(overrides: Partial<IRolloutConfig> = {}): IRolloutConfig {
    return {
      deploymentId: 'd1',
      strategy: 'canary',
      percentage: 100,
      targetRegions: ['NA', 'EU'],
      canaryPercentage: 5,
      autoPromote: true,
      promotionCriteria: [],
      rollbackOnFailure: true,
      ...overrides
    };
  }

  describe('computeRolloutPlan', () => {
    it('should produce correct phases for canary strategy', () => {
      const config = makeConfig({ strategy: 'canary', percentage: 100, canaryPercentage: 5 });
      const plan = service.computeRolloutPlan(config);
      expect(plan.steps.length).toBeGreaterThan(1);
      expect(plan.steps[0].percentage).toBe(5);
      expect(plan.steps[0].regions.length).toBe(1);
      const lastStep = plan.steps[plan.steps.length - 1];
      expect(lastStep.percentage).toBe(100);
    });

    it('should distribute across regions for geographic strategy', () => {
      const config = makeConfig({ strategy: 'geographic', percentage: 100, targetRegions: ['NA', 'EU', 'APAC'] });
      const plan = service.computeRolloutPlan(config);
      expect(plan.steps.length).toBe(3);
      plan.steps.forEach(step => {
        expect(step.regions.length).toBe(1);
      });
      const lastStep = plan.steps[plan.steps.length - 1];
      expect(lastStep.percentage).toBeLessThanOrEqual(100);
    });

    it('should have even increments for uniform (percentage) strategy', () => {
      const config = makeConfig({ strategy: 'percentage', percentage: 50, targetRegions: ['NA'] });
      const plan = service.computeRolloutPlan(config);
      expect(plan.steps.length).toBe(5);
      plan.steps.forEach((step, i) => {
        expect(step.percentage).toBe((i + 1) * 10);
      });
    });

    it('should compute totalEstimatedTime as sum of step times', () => {
      const config = makeConfig({ strategy: 'percentage', percentage: 30 });
      const plan = service.computeRolloutPlan(config);
      const sumTime = plan.steps.reduce((sum, s) => sum + s.estimatedTime, 0);
      expect(plan.totalEstimatedTime).toBe(sumTime);
    });

    it('should compute totalUsers correctly', () => {
      const config = makeConfig({ strategy: 'percentage', percentage: 50, targetRegions: ['NA'] });
      const plan = service.computeRolloutPlan(config);
      expect(plan.totalUsers).toBe(Math.round(3200000 * 0.5));
    });
  });

  describe('computeAffectedUsers', () => {
    it('should compute correct user count for single region', () => {
      const users = service.computeAffectedUsers(['NA'], 50);
      expect(users).toBe(Math.round(3200000 * 0.5));
    });

    it('should compute correct user count for multiple regions', () => {
      const users = service.computeAffectedUsers(['NA', 'EU'], 100);
      expect(users).toBe(3200000 + 2800000);
    });

    it('should return 0 for unknown regions', () => {
      const users = service.computeAffectedUsers(['UNKNOWN'], 100);
      expect(users).toBe(0);
    });

    it('should return 0 for 0 percentage', () => {
      const users = service.computeAffectedUsers(['NA'], 0);
      expect(users).toBe(0);
    });
  });

  describe('computeGeographicDistribution', () => {
    it('should sum percentages to 100%', () => {
      const dist = service.computeGeographicDistribution(['NA', 'EU', 'APAC']);
      const totalPct = dist.reduce((sum, d) => sum + d.percentage, 0);
      expect(totalPct).toBeCloseTo(100, 1);
    });

    it('should respect region weighting (NA has more users than MEA)', () => {
      const dist = service.computeGeographicDistribution(['NA', 'MEA']);
      const na = dist.find(d => d.region === 'NA')!;
      const mea = dist.find(d => d.region === 'MEA')!;
      expect(na.percentage).toBeGreaterThan(mea.percentage);
      expect(na.users).toBeGreaterThan(mea.users);
    });

    it('should return 0% for unknown regions', () => {
      const dist = service.computeGeographicDistribution(['UNKNOWN']);
      expect(dist[0].percentage).toBe(0);
      expect(dist[0].users).toBe(0);
    });
  });

  describe('estimateTimeToCompletion', () => {
    it('should account for remaining percentage and rate', () => {
      const hours = service.estimateTimeToCompletion(20, 100, 10);
      expect(hours).toBe(8);
    });

    it('should return 0 when already at target', () => {
      const hours = service.estimateTimeToCompletion(100, 100, 10);
      expect(hours).toBe(0);
    });

    it('should return Infinity for zero rate', () => {
      const hours = service.estimateTimeToCompletion(0, 100, 0);
      expect(hours).toBe(Infinity);
    });

    it('should ceil fractional hours', () => {
      const hours = service.estimateTimeToCompletion(0, 15, 10);
      expect(hours).toBe(2);
    });
  });
});
