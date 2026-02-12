import { Injectable } from '@angular/core';
import { IFlakyTestRecord, ITestResult } from '../models/qa.models';
import { standardDeviation, mean } from '../../../shared/utils/number-utils';

@Injectable({
  providedIn: 'root'
})
export class FlakyTestDetectionService {

  identifyFlakyTests(results: ITestResult[], minRuns: number = 5, flakyThreshold: number = 0.1): IFlakyTestRecord[] {
    const testMap = new Map<string, ITestResult[]>();

    results.forEach(result => {
      const key = `${result.className}.${result.testName}`;
      if (!testMap.has(key)) testMap.set(key, []);
      testMap.get(key)!.push(result);
    });

    const flakyTests: IFlakyTestRecord[] = [];
    testMap.forEach((runs, key) => {
      if (runs.length < minRuns) return;

      const failures = runs.filter(r => r.status === 'failed');
      const failureRate = failures.length / runs.length;

      if (failureRate >= flakyThreshold && failureRate < 1.0) {
        const durations = runs.map(r => r.duration);
        const parts = key.split('.');
        flakyTests.push({
          testName: parts.pop() || '',
          className: parts.join('.'),
          totalRuns: runs.length,
          failureCount: failures.length,
          failureRate: Math.round(failureRate * 100 * 10) / 10,
          lastFailure: new Date(Math.max(...failures.map(f => new Date(f.id).getTime() || Date.now()))),
          lastSuccess: new Date(),
          avgDuration: Math.round(mean(durations)),
          isQuarantined: failureRate > 0.3
        });
      }
    });

    return flakyTests.sort((a, b) => b.failureRate - a.failureRate);
  }

  computeStabilityScore(record: IFlakyTestRecord): number {
    const baseScore = 100 - record.failureRate;
    const recencyPenalty = this.daysSinceLastFailure(record.lastFailure) < 7 ? 10 : 0;
    const durationPenalty = record.avgDuration > 5000 ? 5 : 0;
    return Math.max(0, Math.round(baseScore - recencyPenalty - durationPenalty));
  }

  shouldQuarantine(record: IFlakyTestRecord): boolean {
    return record.failureRate > 25 ||
      (record.failureRate > 15 && this.daysSinceLastFailure(record.lastFailure) < 3);
  }

  analyzeFailurePattern(record: IFlakyTestRecord): string {
    if (record.failureRate > 40) return 'Consistently unstable — likely a real bug or environment issue';
    if (record.failureRate > 20) return 'Frequently flaky — possible race condition or timing issue';
    if (record.failureRate > 10) return 'Occasionally flaky — may be related to external dependencies';
    return 'Rarely fails — likely an intermittent environment issue';
  }

  private daysSinceLastFailure(lastFailure: Date): number {
    return Math.floor((Date.now() - new Date(lastFailure).getTime()) / (1000 * 60 * 60 * 24));
  }
}
