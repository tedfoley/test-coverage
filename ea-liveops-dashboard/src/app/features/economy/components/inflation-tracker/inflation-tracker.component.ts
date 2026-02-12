import { Component, OnInit } from '@angular/core';
import { EconomyApiService } from '../../services/economy-api.service';
import { CurrencyBalanceService } from '../../services/currency-balance.service';

@Component({
  selector: 'app-inflation-tracker',
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Inflation Projection</mat-card-title>
        <mat-card-subtitle>30-day currency inflation forecast</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <app-chart-wrapper [chartType]="'line'" [chartData]="chartData" height="300px"></app-chart-wrapper>
      </mat-card-content>
    </mat-card>
  `
})
export class InflationTrackerComponent implements OnInit {
  chartData: any = { labels: [], datasets: [] };

  constructor(
    private economyApi: EconomyApiService,
    private currencyBalance: CurrencyBalanceService
  ) {}

  ngOnInit(): void {
    this.economyApi.getCurrencyFlows('EA SPORTS FC 26').subscribe(flows => {
      const projections = this.currencyBalance.projectInflation(flows, 30);
      this.chartData = {
        labels: projections.map((_, i) => `Day ${i + 1}`),
        datasets: [{
          label: 'Projected Currency Growth',
          data: projections,
          borderColor: '#ff9800',
          backgroundColor: 'rgba(255, 152, 0, 0.1)',
          fill: true,
          tension: 0.4,
          borderDash: [5, 5]
        }]
      };
    });
  }
}
