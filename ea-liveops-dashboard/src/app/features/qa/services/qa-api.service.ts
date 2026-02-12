import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ITestRun, ITestResult, ICoverageReport, IFlakyTestRecord } from '../models/qa.models';

const MOCK_TEST_RUNS: ITestRun[] = [
  { id: 'tr-1', suiteName: 'Core Gameplay Tests', platform: 'PC', gameTitle: 'EA SPORTS FC 26', startedAt: new Date('2026-02-10T10:00:00'), completedAt: new Date('2026-02-10T10:45:00'), status: 'passed', totalTests: 342, passed: 338, failed: 3, skipped: 1, duration: 2700, triggeredBy: 'CI Pipeline', branch: 'main' },
  { id: 'tr-2', suiteName: 'Matchmaking Integration', platform: 'PlayStation', gameTitle: 'Madden NFL 26', startedAt: new Date('2026-02-10T11:00:00'), completedAt: new Date('2026-02-10T12:15:00'), status: 'failed', totalTests: 156, passed: 140, failed: 14, skipped: 2, duration: 4500, triggeredBy: 'Pull Request #423', branch: 'feature/new-matchmaking' },
  { id: 'tr-3', suiteName: 'Economy System Tests', platform: 'PC', gameTitle: 'EA SPORTS FC 26', startedAt: new Date('2026-02-10T14:00:00'), completedAt: new Date('2026-02-10T14:30:00'), status: 'passed', totalTests: 89, passed: 87, failed: 1, skipped: 1, duration: 1800, triggeredBy: 'Nightly Build', branch: 'develop' },
  { id: 'tr-4', suiteName: 'UI Regression Suite', platform: 'Xbox', gameTitle: 'Battlefield 2042', startedAt: new Date('2026-02-09T09:00:00'), completedAt: new Date('2026-02-09T11:00:00'), status: 'passed', totalTests: 521, passed: 518, failed: 0, skipped: 3, duration: 7200, triggeredBy: 'CI Pipeline', branch: 'main' },
  { id: 'tr-5', suiteName: 'Battle Royale Stress Test', platform: 'PC', gameTitle: 'Apex Legends', startedAt: new Date('2026-02-09T15:00:00'), completedAt: new Date('2026-02-09T16:30:00'), status: 'failed', totalTests: 78, passed: 65, failed: 12, skipped: 1, duration: 5400, triggeredBy: 'Manual Run', branch: 'feature/new-legend' },
  { id: 'tr-6', suiteName: 'Build System Tests', platform: 'PC', gameTitle: 'The Sims 5', startedAt: new Date('2026-02-11T08:00:00'), status: 'running', totalTests: 200, passed: 145, failed: 2, skipped: 0, duration: 0, triggeredBy: 'CI Pipeline', branch: 'main' },
  { id: 'tr-7', suiteName: 'Multiplayer Sync Tests', platform: 'Cross-platform', gameTitle: 'Need for Speed Unbound', startedAt: new Date('2026-02-08T10:00:00'), completedAt: new Date('2026-02-08T10:45:00'), status: 'passed', totalTests: 112, passed: 110, failed: 1, skipped: 1, duration: 2700, triggeredBy: 'Nightly Build', branch: 'main' },
];

@Injectable({
  providedIn: 'root'
})
export class QaApiService {

  getTestRuns(filters?: { gameTitle?: string; status?: string; platform?: string }): Observable<ITestRun[]> {
    let runs = [...MOCK_TEST_RUNS];
    if (filters?.gameTitle) runs = runs.filter(r => r.gameTitle === filters.gameTitle);
    if (filters?.status) runs = runs.filter(r => r.status === filters.status);
    if (filters?.platform) runs = runs.filter(r => r.platform === filters.platform);
    return of(runs).pipe(delay(300));
  }

  getTestRunById(id: string): Observable<ITestRun | undefined> {
    return of(MOCK_TEST_RUNS.find(r => r.id === id)).pipe(delay(200));
  }

  // TODO: refactor this to use actual test result data
  getTestResults(testRunId: string): Observable<ITestResult[]> {
    const results: ITestResult[] = [];
    const run = MOCK_TEST_RUNS.find(r => r.id === testRunId);
    if (!run) return of([]).pipe(delay(200));

    for (let i = 0; i < Math.min(run.totalTests, 20); i++) {
      const status = i < run.failed ? 'failed' : i < run.failed + run.skipped ? 'skipped' : 'passed';
      results.push({
        id: `result-${testRunId}-${i}`,
        testRunId,
        testName: `test_${['verify', 'check', 'validate', 'ensure'][i % 4]}_${['player_spawn', 'match_start', 'score_update', 'leaderboard', 'chat_message', 'item_purchase', 'currency_transfer', 'session_end'][i % 8]}`,
        className: `com.ea.${run.gameTitle.toLowerCase().replace(/\s+/g, '')}.tests.${['GameplayTest', 'NetworkTest', 'UITest', 'EconomyTest'][i % 4]}`,
        status: status as any,
        duration: Math.random() * 5000 + 100,
        errorMessage: status === 'failed' ? 'Assertion failed: expected value to match' : undefined,
        stackTrace: status === 'failed' ? `at com.ea.test.assertions.assertEqual(Assertions.java:45)\n  at com.ea.test.GameplayTest.test(GameplayTest.java:${i * 10 + 20})` : undefined,
        retryCount: status === 'failed' ? 1 : 0
      });
    }

    return of(results).pipe(delay(300));
  }

  async getCoverageReports(): Promise<ICoverageReport[]> {
    return [
      {
        id: 'cov-1',
        gameTitle: 'EA SPORTS FC 26',
        branch: 'main',
        timestamp: new Date('2026-02-10'),
        totalLines: 145000,
        coveredLines: 98600,
        lineCoverage: 68.0,
        branchCoverage: 52.3,
        functionCoverage: 71.5,
        modules: [
          { name: 'Gameplay', path: 'src/gameplay', lineCoverage: 78.2, branchCoverage: 65.1, functionCoverage: 82.0, totalLines: 45000, coveredLines: 35190 },
          { name: 'Networking', path: 'src/networking', lineCoverage: 72.1, branchCoverage: 58.4, functionCoverage: 75.0, totalLines: 30000, coveredLines: 21630 },
          { name: 'UI', path: 'src/ui', lineCoverage: 45.3, branchCoverage: 32.1, functionCoverage: 50.2, totalLines: 35000, coveredLines: 15855 },
          { name: 'Economy', path: 'src/economy', lineCoverage: 82.5, branchCoverage: 70.2, functionCoverage: 85.0, totalLines: 20000, coveredLines: 16500 },
          { name: 'Analytics', path: 'src/analytics', lineCoverage: 61.7, branchCoverage: 45.0, functionCoverage: 64.3, totalLines: 15000, coveredLines: 9255 }
        ]
      }
    ];
  }

  getFlakyTests(): Observable<IFlakyTestRecord[]> {
    const flaky: IFlakyTestRecord[] = [
      { testName: 'test_matchmaking_timeout', className: 'NetworkTest', totalRuns: 100, failureCount: 23, failureRate: 23, lastFailure: new Date('2026-02-10'), lastSuccess: new Date('2026-02-11'), avgDuration: 4500, isQuarantined: false },
      { testName: 'test_leaderboard_race_condition', className: 'LeaderboardTest', totalRuns: 50, failureCount: 8, failureRate: 16, lastFailure: new Date('2026-02-09'), lastSuccess: new Date('2026-02-10'), avgDuration: 2300, isQuarantined: true },
      { testName: 'test_chat_message_delivery', className: 'ChatTest', totalRuns: 200, failureCount: 15, failureRate: 7.5, lastFailure: new Date('2026-02-08'), lastSuccess: new Date('2026-02-11'), avgDuration: 1200, isQuarantined: false },
      { testName: 'test_player_disconnect_recovery', className: 'SessionTest', totalRuns: 80, failureCount: 12, failureRate: 15, lastFailure: new Date('2026-02-10'), lastSuccess: new Date('2026-02-10'), avgDuration: 6700, isQuarantined: false },
      { testName: 'test_concurrent_item_purchase', className: 'EconomyTest', totalRuns: 150, failureCount: 31, failureRate: 20.7, lastFailure: new Date('2026-02-11'), lastSuccess: new Date('2026-02-11'), avgDuration: 3400, isQuarantined: true },
    ];
    return of(flaky).pipe(delay(300));
  }
}
