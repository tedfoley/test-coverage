import { TestBed } from '@angular/core/testing';
import { FlakyTestDetectionService } from './flaky-test-detection.service';
import { ITestResult, IFlakyTestRecord } from '../models/qa.models';

describe('FlakyTestDetectionService', () => {
  let service: FlakyTestDetectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlakyTestDetectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  function makeResult(className: string, testName: string, status: 'passed' | 'failed', duration: number = 1000): ITestResult {
    return {
      id: `${Date.now()}-${Math.random()}`,
      testRunId: 'run-1',
      testName,
      className,
      status,
      duration,
      retryCount: 0
    };
  }

  describe('identifyFlakyTests', () => {
    it('should identify tests with mixed pass/fail results as flaky', () => {
      const results: ITestResult[] = [
        makeResult('LoginSuite', 'shouldLogin', 'passed'),
        makeResult('LoginSuite', 'shouldLogin', 'failed'),
        makeResult('LoginSuite', 'shouldLogin', 'passed'),
        makeResult('LoginSuite', 'shouldLogin', 'failed'),
        makeResult('LoginSuite', 'shouldLogin', 'passed'),
      ];
      const flaky = service.identifyFlakyTests(results, 5, 0.1);
      expect(flaky.length).toBe(1);
      expect(flaky[0].testName).toBe('shouldLogin');
    });

    it('should exclude consistently passing tests', () => {
      const results: ITestResult[] = [];
      for (let i = 0; i < 10; i++) {
        results.push(makeResult('StableSuite', 'alwaysPasses', 'passed'));
      }
      const flaky = service.identifyFlakyTests(results, 5, 0.1);
      expect(flaky.length).toBe(0);
    });

    it('should exclude consistently failing tests (100% failure rate)', () => {
      const results: ITestResult[] = [];
      for (let i = 0; i < 10; i++) {
        results.push(makeResult('BrokenSuite', 'alwaysFails', 'failed'));
      }
      const flaky = service.identifyFlakyTests(results, 5, 0.1);
      expect(flaky.length).toBe(0);
    });

    it('should exclude tests below minimum runs threshold', () => {
      const results: ITestResult[] = [
        makeResult('ShortSuite', 'fewRuns', 'passed'),
        makeResult('ShortSuite', 'fewRuns', 'failed'),
      ];
      const flaky = service.identifyFlakyTests(results, 5, 0.1);
      expect(flaky.length).toBe(0);
    });

    it('should sort results by failure rate descending', () => {
      const results: ITestResult[] = [];
      for (let i = 0; i < 10; i++) {
        results.push(makeResult('SuiteA', 'lowFlaky', i < 2 ? 'failed' : 'passed'));
        results.push(makeResult('SuiteB', 'highFlaky', i < 5 ? 'failed' : 'passed'));
      }
      const flaky = service.identifyFlakyTests(results, 5, 0.1);
      expect(flaky.length).toBe(2);
      expect(flaky[0].failureRate).toBeGreaterThanOrEqual(flaky[1].failureRate);
    });
  });

  describe('computeStabilityScore', () => {
    it('should return high score for low failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 5, failureRate: 5,
        lastFailure: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      const score = service.computeStabilityScore(record);
      expect(score).toBe(95);
    });

    it('should apply recency penalty for recent failures', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 5, failureRate: 5,
        lastFailure: new Date(),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      const score = service.computeStabilityScore(record);
      expect(score).toBe(85);
    });

    it('should apply duration penalty for slow tests', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 5, failureRate: 5,
        lastFailure: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastSuccess: new Date(), avgDuration: 10000, isQuarantined: false
      };
      const score = service.computeStabilityScore(record);
      expect(score).toBe(90);
    });

    it('should return 0 for 100% failure rate with all penalties', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 10,
        failureCount: 10, failureRate: 100,
        lastFailure: new Date(),
        lastSuccess: new Date(), avgDuration: 10000, isQuarantined: true
      };
      const score = service.computeStabilityScore(record);
      expect(score).toBe(0);
    });
  });

  describe('shouldQuarantine', () => {
    it('should quarantine tests with failure rate above 25%', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 30, failureRate: 30,
        lastFailure: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.shouldQuarantine(record)).toBeTrue();
    });

    it('should quarantine tests with >15% failure rate and recent failure', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 20, failureRate: 20,
        lastFailure: new Date(),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.shouldQuarantine(record)).toBeTrue();
    });

    it('should not quarantine tests with low failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 5, failureRate: 5,
        lastFailure: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.shouldQuarantine(record)).toBeFalse();
    });

    it('should not quarantine 15% failure rate with old failure', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 16, failureRate: 16,
        lastFailure: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.shouldQuarantine(record)).toBeFalse();
    });
  });

  describe('analyzeFailurePattern', () => {
    it('should identify consistently unstable for >40% failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 50, failureRate: 50,
        lastFailure: new Date(), lastSuccess: new Date(), avgDuration: 1000, isQuarantined: true
      };
      expect(service.analyzeFailurePattern(record)).toContain('Consistently unstable');
    });

    it('should identify frequently flaky for >20% failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 25, failureRate: 25,
        lastFailure: new Date(), lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.analyzeFailurePattern(record)).toContain('Frequently flaky');
    });

    it('should identify occasionally flaky for >10% failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 15, failureRate: 15,
        lastFailure: new Date(), lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.analyzeFailurePattern(record)).toContain('Occasionally flaky');
    });

    it('should identify rarely fails for low failure rate', () => {
      const record: IFlakyTestRecord = {
        testName: 'test1', className: 'Suite', totalRuns: 100,
        failureCount: 5, failureRate: 5,
        lastFailure: new Date(), lastSuccess: new Date(), avgDuration: 1000, isQuarantined: false
      };
      expect(service.analyzeFailurePattern(record)).toContain('Rarely fails');
    });
  });
});
