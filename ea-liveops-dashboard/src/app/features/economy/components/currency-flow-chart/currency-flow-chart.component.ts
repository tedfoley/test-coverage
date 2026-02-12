import { Component, Input, OnInit } from '@angular/core';
import { EconomyApiService } from '../../services/economy-api.service';
import { CurrencyBalanceService } from '../../services/currency-balance.service';

@Component({
  selector: 'app-currency-flow-chart',
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Currency Flow (Sources vs Sinks)</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-chart-wrapper [chartType]="'bar'" [chartData]="chartData" [chartOptions]="chartOptions" height="300px"></app-chart-wrapper>
      </mat-card-content>
    </mat-card>
  `
})
export class CurrencyFlowChartComponent implements OnInit {
  @Input() gameTitle = '';
  chartData: any = { labels: [], datasets: [] };
  chartOptions = { scales: { y: { beginAtZero: true } }, plugins: { legend: { position: 'top' as const } } };

  constructor(private economyApi: EconomyApiService, private currencyBalance: CurrencyBalanceService) {}

  ngOnInit(): void {
    this.economyApi.getCurrencyFlows(this.gameTitle).subscribe(flows => {
      const netFlows = this.currencyBalance.computeNetFlow(flows);
      this.chartData = {
        labels: netFlows.map(f => f.date.substring(5)),
        datasets: [
          { label: 'Inflow', data: netFlows.map(f => f.inflow), backgroundColor: 'rgba(76, 175, 80, 0.7)' },
          { label: 'Outflow', data: netFlows.map(f => -f.outflow), backgroundColor: 'rgba(244, 67, 54, 0.7)' }
        ]
      };
    });
  }
}
