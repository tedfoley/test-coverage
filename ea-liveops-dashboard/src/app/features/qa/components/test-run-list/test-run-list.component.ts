import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ITestRun } from '../../models/qa.models';

@Component({
  selector: 'app-test-run-list',
  template: `
    <div class="test-run-list">
      <div *ngFor="let run of testRuns" class="run-item" (click)="onSelect(run)" [ngClass]="'run-' + run.status">
        <div class="run-icon">
          <mat-icon *ngIf="run.status === 'passed'">check_circle</mat-icon>
          <mat-icon *ngIf="run.status === 'failed'">cancel</mat-icon>
          <mat-icon *ngIf="run.status === 'running'">sync</mat-icon>
        </div>
        <div class="run-info">
          <strong>{{ run.suiteName }}</strong>
          <span class="run-meta">{{ run.gameTitle }} · {{ run.platform }} · {{ run.branch }}</span>
        </div>
        <div class="run-stats">
          <span class="stat passed">{{ run.passed }}</span>
          <span class="stat failed" *ngIf="run.failed > 0">{{ run.failed }}</span>
          <span class="stat skipped" *ngIf="run.skipped > 0">{{ run.skipped }}</span>
          <span class="stat total">/ {{ run.totalTests }}</span>
        </div>
        <span class="run-time">{{ run.startedAt | date:'short' }}</span>
      </div>
    </div>
  `,
  styles: [`
    .run-item { display: flex; align-items: center; gap: 16px; padding: 12px 16px; border-bottom: 1px solid #eee; cursor: pointer; }
    .run-item:hover { background: #f5f5f5; }
    .run-icon mat-icon { font-size: 28px; width: 28px; height: 28px; }
    .run-passed .run-icon mat-icon { color: #4caf50; }
    .run-failed .run-icon mat-icon { color: #f44336; }
    .run-running .run-icon mat-icon { color: #1976d2; }
    .run-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .run-meta { font-size: 12px; color: #999; }
    .run-stats { display: flex; gap: 8px; font-size: 13px; font-weight: 600; }
    .stat.passed { color: #4caf50; }
    .stat.failed { color: #f44336; }
    .stat.skipped { color: #ff9800; }
    .stat.total { color: #999; }
    .run-time { font-size: 12px; color: #999; min-width: 120px; text-align: right; }
  `]
})
export class TestRunListComponent {
  @Input() testRuns: ITestRun[] = [];

  constructor(private router: Router) {}

  onSelect(run: ITestRun): void {
    this.router.navigate(['/qa/runs', run.id]);
  }
}
