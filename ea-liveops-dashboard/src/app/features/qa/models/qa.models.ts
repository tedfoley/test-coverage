export type TestStatus = 'passed' | 'failed' | 'skipped' | 'error' | 'running';

export interface ITestRun {
  id: string;
  suiteName: string;
  platform: string;
  gameTitle: string;
  startedAt: Date;
  completedAt?: Date;
  status: TestStatus;
  totalTests: number;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  triggeredBy: string;
  branch: string;
}

export interface ITestResult {
  id: string;
  testRunId: string;
  testName: string;
  className: string;
  status: TestStatus;
  duration: number;
  errorMessage?: string;
  stackTrace?: string;
  screenshotUrl?: string;
  retryCount: number;
}

export interface ICoverageReport {
  id: string;
  gameTitle: string;
  branch: string;
  timestamp: Date;
  totalLines: number;
  coveredLines: number;
  lineCoverage: number;
  branchCoverage: number;
  functionCoverage: number;
  modules: ICoverageModule[];
}

export interface ICoverageModule {
  name: string;
  path: string;
  lineCoverage: number;
  branchCoverage: number;
  functionCoverage: number;
  totalLines: number;
  coveredLines: number;
}

export interface IFlakyTestRecord {
  testName: string;
  className: string;
  totalRuns: number;
  failureCount: number;
  failureRate: number;
  lastFailure: Date;
  lastSuccess: Date;
  avgDuration: number;
  isQuarantined: boolean;
}

export interface IBugLink {
  testResultId: string;
  bugId: string;
  bugUrl: string;
  bugTitle: string;
  bugStatus: 'open' | 'in-progress' | 'resolved' | 'closed';
  linkedBy: string;
  linkedAt: Date;
}
