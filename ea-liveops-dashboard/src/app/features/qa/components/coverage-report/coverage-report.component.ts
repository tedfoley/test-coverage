import { Component, OnInit } from '@angular/core';
import { QaApiService } from '../../services/qa-api.service';
import { CoverageAnalysisService, ICoverageGap } from '../../services/coverage-analysis.service';
import { ICoverageReport } from '../../models/qa.models';

@Component({
  selector: 'app-coverage-report',
  templateUrl: './coverage-report.component.html',
  styleUrls: ['./coverage-report.component.scss']
})
export class CoverageReportComponent implements OnInit {
  report: ICoverageReport | null = null;
  gaps: ICoverageGap[] = [];
  chartData: any = { labels: [], datasets: [] };
  loading = true;

  constructor(
    private qaApi: QaApiService,
    private coverageAnalysis: CoverageAnalysisService
  ) {}

  ngOnInit(): void {
    this.qaApi.getCoverageReports().then(reports => {
      if (reports.length > 0) {
        this.report = reports[0];
        this.gaps = this.coverageAnalysis.identifyCoverageGaps(reports[0]);
        this.buildChart(reports[0]);
      }
      this.loading = false;
    });
  }

  private buildChart(report: ICoverageReport): void {
    this.chartData = {
      labels: report.modules.map(m => m.name),
      datasets: [
        { label: 'Line Coverage', data: report.modules.map(m => m.lineCoverage), backgroundColor: 'rgba(25, 118, 210, 0.7)' },
        { label: 'Branch Coverage', data: report.modules.map(m => m.branchCoverage), backgroundColor: 'rgba(76, 175, 80, 0.7)' },
        { label: 'Function Coverage', data: report.modules.map(m => m.functionCoverage), backgroundColor: 'rgba(255, 152, 0, 0.7)' }
      ]
    };
  }
}
