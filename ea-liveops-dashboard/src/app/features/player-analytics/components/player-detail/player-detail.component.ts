import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnalyticsApiService } from '../../services/analytics-api.service';
import { IPlayerMetrics, ISessionData } from '../../models/player-analytics.models';

@Component({
  selector: 'app-player-detail',
  templateUrl: './player-detail.component.html',
  styleUrls: ['./player-detail.component.scss']
})
export class PlayerDetailComponent implements OnInit {
  player: IPlayerMetrics | null = null;
  sessions: ISessionData[] = [];
  loading = true;
  playerId = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private analyticsApi: AnalyticsApiService
  ) {}

  ngOnInit(): void {
    this.playerId = this.route.snapshot.params['id'];
    this.loadPlayerData();
  }

  goBack(): void {
    this.router.navigate(['/analytics/search']);
  }

  private loadPlayerData(): void {
    this.loading = true;
    this.analyticsApi.getPlayerById(this.playerId).subscribe(player => {
      this.player = player ?? null;
      if (player) {
        this.analyticsApi.getSessionData(player.playerId).subscribe(sessions => {
          this.sessions = sessions;
          this.loading = false;
        });
      } else {
        this.loading = false;
      }
    });
  }
}
