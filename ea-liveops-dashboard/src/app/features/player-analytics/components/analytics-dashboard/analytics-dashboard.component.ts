import { Component, OnInit } from '@angular/core';
import { AnalyticsApiService } from '../../services/analytics-api.service';
import { IPlayerAnalyticsSummary, ITimeSeriesDataPoint } from '../../models/player-analytics.models';
import { abbreviateNumber } from '../../../../shared/utils/number-utils';

@Component({
  selector: 'app-analytics-dashboard',
  templateUrl: './analytics-dashboard.component.html',
  styleUrls: ['./analytics-dashboard.component.scss']
})
export class AnalyticsDashboardComponent implements OnInit {
  summary: IPlayerAnalyticsSummary | null = null;
  selectedGame = 'EA SPORTS FC 26';
  loading = true;
  dauData: ITimeSeriesDataPoint[] = [];
  ccuData: ITimeSeriesDataPoint[] = [];

  gameOptions = [
    'EA SPORTS FC 26',
    'Madden NFL 26',
    'Battlefield 2042',
    'Apex Legends',
    'The Sims 5',
    'EA SPORTS College Football 26',
    'Star Wars Jedi: Survivor',
    'Need for Speed Unbound'
  ];

  constructor(private analyticsApi: AnalyticsApiService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  onGameChange(game: string): void {
    this.selectedGame = game;
    this.loadDashboard();
  }

  formatNumber(value: number): string {
    return abbreviateNumber(value);
  }

  private loadDashboard(): void {
    this.loading = true;
    this.analyticsApi.getSummary(this.selectedGame).subscribe(summary => {
      this.summary = summary;
      this.loading = false;
    });

    this.analyticsApi.getDailyActiveUsers(this.selectedGame, 30).subscribe(data => {
      this.dauData = data;
    });

    this.analyticsApi.getConcurrentUsers(this.selectedGame).subscribe(data => {
      this.ccuData = data;
    });
  }
}
