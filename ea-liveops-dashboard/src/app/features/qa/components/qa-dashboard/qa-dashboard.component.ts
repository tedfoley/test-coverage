import { Component, OnInit } from '@angular/core';
import { QaApiService } from '../../services/qa-api.service';
import { CoverageAnalysisService } from '../../services/coverage-analysis.service';
import { ITestRun, ICoverageReport } from '../../models/qa.models';

@Component({
  selector: 'app-qa-dashboard',
  templateUrl: './qa-dashboard.component.html',
  styleUrls: ['./qa-dashboard.component.scss']
})
export class QaDashboardComponent implements OnInit {
  testRuns: ITestRun[] = [];
  coverageReport: ICoverageReport | null = null;
  coverageHealth: any = null;
  loading = true;

  stats = { totalRuns: 0, passRate: 0, avgDuration: 0, flakyCount: 0 };

  constructor(
    private qaApi: QaApiService,
    private coverageAnalysis: CoverageAnalysisService
  ) {}

  ngOnInit(): void {
    this.qaApi.getTestRuns().subscribe(runs => {
      this.testRuns = runs;
      this.stats.totalRuns = runs.length;
      const passed = runs.filter(r => r.status === 'passed').length;
      this.stats.passRate = runs.length > 0 ? Math.round((passed / runs.length) * 100) : 0;
      this.stats.avgDuration = runs.length > 0 ? Math.round(runs.reduce((sum, r) => sum + r.duration, 0) / runs.length / 60) : 0;
      this.loading = false;
    });

    this.qaApi.getCoverageReports().then(reports => {
      if (reports.length > 0) {
        this.coverageReport = reports[0];
        this.coverageHealth = this.coverageAnalysis.computeOverallHealth(reports[0]);
      }
    });

    this.qaApi.getFlakyTests().subscribe(flaky => {
      this.stats.flakyCount = flaky.length;
    });
  }
}
