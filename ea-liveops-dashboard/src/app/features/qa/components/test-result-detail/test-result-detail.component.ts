import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QaApiService } from '../../services/qa-api.service';
import { ITestRun, ITestResult } from '../../models/qa.models';

@Component({
  selector: 'app-test-result-detail',
  template: `
    <div class="test-result-detail" *ngIf="testRun">
      <h2>{{ testRun.suiteName }}</h2>
      <div class="run-summary">
        <app-status-badge [status]="testRun.status"></app-status-badge>
        <span>{{ testRun.gameTitle }} · {{ testRun.platform }}</span>
        <span>{{ testRun.passed }}/{{ testRun.totalTests }} passed</span>
      </div>

      <div class="results-list">
        <div *ngFor="let result of results" class="result-item" [ngClass]="'result-' + result.status" (click)="selectedResult = result">
          <mat-icon *ngIf="result.status === 'passed'">check</mat-icon>
          <mat-icon *ngIf="result.status === 'failed'">close</mat-icon>
          <mat-icon *ngIf="result.status === 'skipped'">remove</mat-icon>
          <div class="result-info">
            <span class="test-name">{{ result.testName }}</span>
            <span class="class-name">{{ result.className }}</span>
          </div>
          <span class="duration">{{ result.duration | number:'1.0-0' }}ms</span>
        </div>
      </div>

      <mat-card *ngIf="selectedResult && selectedResult.errorMessage" class="error-card">
        <mat-card-header><mat-card-title>Error Details</mat-card-title></mat-card-header>
        <mat-card-content>
          <p class="error-message">{{ selectedResult.errorMessage }}</p>
          <pre *ngIf="selectedResult.stackTrace" class="stack-trace">{{ selectedResult.stackTrace }}</pre>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .test-result-detail { padding: 24px; }
    .run-summary { display: flex; align-items: center; gap: 16px; margin: 12px 0 24px 0; color: #666; }
    .results-list { max-height: 500px; overflow-y: auto; }
    .result-item { display: flex; align-items: center; gap: 12px; padding: 8px 12px; border-bottom: 1px solid #f0f0f0; cursor: pointer; }
    .result-item:hover { background: #fafafa; }
    .result-passed mat-icon { color: #4caf50; }
    .result-failed mat-icon { color: #f44336; }
    .result-skipped mat-icon { color: #ff9800; }
    .result-info { flex: 1; display: flex; flex-direction: column; }
    .test-name { font-size: 13px; font-weight: 500; }
    .class-name { font-size: 11px; color: #999; }
    .duration { font-size: 12px; color: #999; }
    .error-card { margin-top: 24px; }
    .error-message { color: #f44336; font-weight: 500; }
    .stack-trace { background: #263238; color: #eeffff; padding: 16px; border-radius: 4px; font-size: 12px; overflow-x: auto; }
  `]
})
export class TestResultDetailComponent implements OnInit {
  testRun: ITestRun | null = null;
  results: ITestResult[] = [];
  selectedResult: ITestResult | null = null;

  constructor(private route: ActivatedRoute, private qaApi: QaApiService) {}

  ngOnInit(): void {
    const runId = this.route.snapshot.params['id'];
    this.qaApi.getTestRunById(runId).subscribe(run => { this.testRun = run ?? null; });
    this.qaApi.getTestResults(runId).subscribe(results => { this.results = results; });
  }
}
