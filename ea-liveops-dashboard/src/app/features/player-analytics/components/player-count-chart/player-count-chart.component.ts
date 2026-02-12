import { Component, Input, OnChanges } from '@angular/core';
import { ITimeSeriesDataPoint } from '../../models/player-analytics.models';

@Component({
  selector: 'app-player-count-chart',
  template: `
    <mat-card class="chart-card">
      <mat-card-header>
        <mat-card-title>Player Count Trends</mat-card-title>
        <mat-card-subtitle>DAU and CCU over time</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <app-chart-wrapper
          [chartType]="'line'"
          [chartData]="chartData"
          [chartOptions]="chartOptions"
          height="350px">
        </app-chart-wrapper>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`.chart-card { height: 100%; }`]
})
export class PlayerCountChartComponent implements OnChanges {
  @Input() dauData: ITimeSeriesDataPoint[] = [];
  @Input() ccuData: ITimeSeriesDataPoint[] = [];

  chartData: any = { labels: [], datasets: [] };
  chartOptions = {
    scales: {
      y: { beginAtZero: false, ticks: { callback: (val: number) => val >= 1000000 ? (val / 1000000).toFixed(1) + 'M' : val >= 1000 ? (val / 1000).toFixed(0) + 'K' : val } }
    },
    plugins: { legend: { position: 'top' as const } }
  };

  ngOnChanges(): void {
    this.updateChart();
  }

  private updateChart(): void {
    const labels = this.dauData.map(d => new Date(d.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    this.chartData = {
      labels,
      datasets: [
        {
          label: 'DAU',
          data: this.dauData.map(d => d.value),
          borderColor: '#1976d2',
          backgroundColor: 'rgba(25, 118, 210, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'CCU',
          data: this.ccuData.map(d => d.value),
          borderColor: '#ff4081',
          backgroundColor: 'rgba(255, 64, 129, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  }
}
