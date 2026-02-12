import { Component, Input, OnInit } from '@angular/core';
import { AnalyticsApiService } from '../../services/analytics-api.service';
import { IRetentionData } from '../../models/player-analytics.models';

@Component({
  selector: 'app-retention-funnel',
  template: `
    <mat-card class="retention-card">
      <mat-card-header>
        <mat-card-title>Retention Funnel</mat-card-title>
        <mat-card-subtitle>Player retention by day</mat-card-subtitle>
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
  styles: [`.retention-card { height: 100%; }`]
})
export class RetentionFunnelComponent implements OnInit {
  @Input() gameTitle = '';

  chartData: any = { labels: [], datasets: [] };
  retentionData: IRetentionData[] = [];
  chartOptions = {
    scales: {
      y: { beginAtZero: true, max: 100, ticks: { callback: (val: number) => val + '%' } }
    }
  };

  constructor(private analyticsApi: AnalyticsApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  private loadData(): void {
    this.analyticsApi.getRetentionData(this.gameTitle).subscribe(data => {
      this.retentionData = data;
      this.updateChart();
    });
  }

  private updateChart(): void {
    if (this.retentionData.length === 0) return;
    const latest = this.retentionData[0];
    this.chartData = {
      labels: ['D1', 'D3', 'D7', 'D14', 'D30', 'D60', 'D90'],
      datasets: [{
        label: 'Retention Rate',
        data: [latest.d1, latest.d3, latest.d7, latest.d14, latest.d30, latest.d60, latest.d90],
        backgroundColor: ['#1976d2', '#1e88e5', '#2196f3', '#42a5f5', '#64b5f6', '#90caf9', '#bbdefb'],
        borderRadius: 4
      }]
    };
  }
}
