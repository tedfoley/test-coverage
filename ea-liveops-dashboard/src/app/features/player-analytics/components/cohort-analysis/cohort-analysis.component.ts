import { Component, OnInit } from '@angular/core';
import { AnalyticsApiService } from '../../services/analytics-api.service';
import { MetricsAggregationService } from '../../services/metrics-aggregation.service';
import { IPlayerMetrics } from '../../models/player-analytics.models';

@Component({
  selector: 'app-cohort-analysis',
  templateUrl: './cohort-analysis.component.html',
  styleUrls: ['./cohort-analysis.component.scss']
})
export class CohortAnalysisComponent implements OnInit {
  segmentBy: 'region' | 'platform' | 'spendTier' = 'region';
  cohortData: { group: string; count: number; avgPlaytime: number; avgSpend: number; percentage: number }[] = [];
  loading = true;
  selectedGame = 'EA SPORTS FC 26';

  chartData: any = { labels: [], datasets: [] };

  constructor(
    private analyticsApi: AnalyticsApiService,
    private metricsAggregation: MetricsAggregationService
  ) {}

  ngOnInit(): void {
    this.loadCohorts();
  }

  onSegmentChange(segment: 'region' | 'platform' | 'spendTier'): void {
    this.segmentBy = segment;
    this.loadCohorts();
  }

  private loadCohorts(): void {
    this.loading = true;
    this.analyticsApi.getPlayerMetrics({ gameTitle: this.selectedGame, pageSize: 100 })
      .subscribe(result => {
        this.cohortData = this.metricsAggregation.computeCohortBreakdown(result.data, this.segmentBy);
        this.updateChart();
        this.loading = false;
      });
  }

  private updateChart(): void {
    this.chartData = {
      labels: this.cohortData.map(c => c.group),
      datasets: [{
        label: 'Player Count',
        data: this.cohortData.map(c => c.count),
        backgroundColor: ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2', '#c62828', '#00838f']
      }]
    };
  }
}
