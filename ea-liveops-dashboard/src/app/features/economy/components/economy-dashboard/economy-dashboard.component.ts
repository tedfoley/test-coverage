import { Component, OnInit } from '@angular/core';
import { EconomyApiService } from '../../services/economy-api.service';
import { CurrencyBalanceService } from '../../services/currency-balance.service';
import { IEconomyMetrics } from '../../models/economy.models';
import { abbreviateNumber } from '../../../../shared/utils/number-utils';

@Component({
  selector: 'app-economy-dashboard',
  templateUrl: './economy-dashboard.component.html',
  styleUrls: ['./economy-dashboard.component.scss']
})
export class EconomyDashboardComponent implements OnInit {
  metrics: IEconomyMetrics | null = null;
  loading = true;
  selectedGame = 'EA SPORTS FC 26';
  sinkSourceRatio: any = null;

  gameOptions = [
    'EA SPORTS FC 26', 'Madden NFL 26', 'Apex Legends', 'The Sims 5'
  ];

  constructor(
    private economyApi: EconomyApiService,
    private currencyBalance: CurrencyBalanceService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  onGameChange(game: string): void {
    this.selectedGame = game;
    this.loadData();
  }

  formatNum(value: number): string {
    return abbreviateNumber(value);
  }

  private loadData(): void {
    this.loading = true;
    this.economyApi.getEconomyMetrics(this.selectedGame).subscribe(metrics => {
      this.metrics = metrics;
      this.loading = false;
    });

    this.economyApi.getCurrencyFlows(this.selectedGame).subscribe(flows => {
      this.sinkSourceRatio = this.currencyBalance.computeSinkSourceRatio(flows);
    });
  }
}
