import { Component, Input, OnInit } from '@angular/core';
import { MetricsAggregationService } from '../../services/metrics-aggregation.service';
import { MOCK_TELEMETRY } from '../../../../mocks/mock-telemetry';

@Component({
  selector: 'app-session-heatmap',
  template: `
    <mat-card class="heatmap-card">
      <mat-card-header>
        <mat-card-title>Session Heatmap</mat-card-title>
        <mat-card-subtitle>Hourly play patterns</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <app-chart-wrapper
          [chartType]="'bar'"
          [chartData]="chartData"
          [chartOptions]="chartOptions"
          height="300px">
        </app-chart-wrapper>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`.heatmap-card { height: 100%; }`]
})
export class SessionHeatmapComponent implements OnInit {
  @Input() gameTitle = '';

  chartData: any = { labels: [], datasets: [] };
  chartOptions = {
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Sessions' } },
      x: { title: { display: true, text: 'Hour of Day' } }
    },
    plugins: { legend: { display: false } }
  };

  constructor(private metricsAggregation: MetricsAggregationService) {}

  ngOnInit(): void {
    const distribution = this.metricsAggregation.computeHourlyDistribution(
      MOCK_TELEMETRY.sessionData.map(s => ({ startTime: s.startTime }))
    );

    this.chartData = {
      labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
      datasets: [{
        label: 'Sessions',
        data: distribution,
        backgroundColor: distribution.map(v => {
          const intensity = Math.min(v / Math.max(...distribution), 1);
          return `rgba(25, 118, 210, ${0.2 + intensity * 0.8})`;
        }),
        borderRadius: 2
      }]
    };
  }
}
