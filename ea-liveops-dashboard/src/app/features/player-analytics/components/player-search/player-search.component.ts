import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnalyticsApiService } from '../../services/analytics-api.service';
import { IPlayerMetrics } from '../../models/player-analytics.models';
import { ITableColumn } from '../../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'app-player-search',
  templateUrl: './player-search.component.html',
  styleUrls: ['./player-search.component.scss']
})
export class PlayerSearchComponent implements OnInit {
  players: IPlayerMetrics[] = [];
  totalPlayers = 0;
  loading = true;
  searchTerm = '';
  selectedPlatform = '';
  currentPage = 1;

  columns: ITableColumn[] = [
    { key: 'gamertag', label: 'Gamertag', sortable: true },
    { key: 'playerId', label: 'Player ID', sortable: true },
    { key: 'platform', label: 'Platform', sortable: true, type: 'badge' },
    { key: 'region', label: 'Region', sortable: true },
    { key: 'gameTitle', label: 'Game', sortable: true },
    { key: 'totalPlaytime', label: 'Playtime (hrs)', sortable: true, type: 'number' },
    { key: 'spendTier', label: 'Spend Tier', type: 'badge' },
    { key: 'lastActive', label: 'Last Active', sortable: true, type: 'date' }
  ];

  constructor(
    private analyticsApi: AnalyticsApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPlayers();
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.currentPage = 1;
    this.loadPlayers();
  }

  onRowClick(player: IPlayerMetrics): void {
    this.router.navigate(['/analytics/player', player.playerId]);
  }

  private loadPlayers(): void {
    this.loading = true;
    this.analyticsApi.getPlayerMetrics({
      search: this.searchTerm,
      platform: this.selectedPlatform,
      page: this.currentPage,
      pageSize: 20
    }).subscribe(result => {
      this.players = result.data;
      this.totalPlayers = result.total;
      this.loading = false;
    });
  }
}
