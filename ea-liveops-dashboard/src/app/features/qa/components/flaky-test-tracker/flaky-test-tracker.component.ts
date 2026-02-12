import { Component, OnInit } from '@angular/core';
import { QaApiService } from '../../services/qa-api.service';
import { FlakyTestDetectionService } from '../../services/flaky-test-detection.service';
import { IFlakyTestRecord } from '../../models/qa.models';

@Component({
  selector: 'app-flaky-test-tracker',
  template: `
    <div class="flaky-tracker">
      <h2>Flaky Test Tracker</h2>
      <div class="flaky-list">
        <mat-card *ngFor="let test of flakyTests" class="flaky-item">
          <div class="flaky-header">
            <strong>{{ test.testName }}</strong>
            <mat-chip-list>
              <mat-chip *ngIf="test.isQuarantined" color="warn" selected>Quarantined</mat-chip>
            </mat-chip-list>
          </div>
          <div class="flaky-details">
            <span>Class: {{ test.className }}</span>
            <span>Failure Rate: <strong [class.high]="test.failureRate > 20">{{ test.failureRate }}%</strong></span>
            <span>Runs: {{ test.totalRuns }} ({{ test.failureCount }} failures)</span>
            <span>Avg Duration: {{ test.avgDuration | number:'1.0-0' }}ms</span>
            <span>Stability: {{ getStabilityScore(test) }}/100</span>
            <span class="pattern">{{ getFailurePattern(test) }}</span>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .flaky-tracker { padding: 24px; h2 { margin: 0 0 16px 0; } }
    .flaky-list { display: flex; flex-direction: column; gap: 12px; }
    .flaky-item { padding: 16px; }
    .flaky-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .flaky-details { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #666; }
    .high { color: #f44336; }
    .pattern { font-style: italic; margin-top: 4px; }
  `]
})
export class FlakyTestTrackerComponent implements OnInit {
  flakyTests: IFlakyTestRecord[] = [];

  constructor(
    private qaApi: QaApiService,
    private flakyDetection: FlakyTestDetectionService
  ) {}

  ngOnInit(): void {
    this.qaApi.getFlakyTests().subscribe(tests => { this.flakyTests = tests; });
  }

  getStabilityScore(test: IFlakyTestRecord): number {
    return this.flakyDetection.computeStabilityScore(test);
  }

  getFailurePattern(test: IFlakyTestRecord): string {
    return this.flakyDetection.analyzeFailurePattern(test);
  }
}
