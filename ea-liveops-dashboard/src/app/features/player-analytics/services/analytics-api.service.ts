import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { IPlayerMetrics, IRetentionData, ISessionData, ITimeSeriesDataPoint, IPlayerAnalyticsSummary } from '../models/player-analytics.models';
import { MOCK_PLAYERS } from '../../../mocks/mock-players';
import { MOCK_TELEMETRY } from '../../../mocks/mock-telemetry';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsApiService {

  getPlayerMetrics(filters?: {
    gameTitle?: string;
    platform?: string;
    region?: string;
    search?: string;
    page?: number;
    pageSize?: number;
  }): Observable<{ data: IPlayerMetrics[]; total: number }> {
    let filtered = [...MOCK_PLAYERS];

    if (filters?.gameTitle) {
      filtered = filtered.filter(p => p.gameTitle === filters.gameTitle);
    }
    if (filters?.platform) {
      filtered = filtered.filter(p => p.platform === filters.platform);
    }
    if (filters?.region) {
      filtered = filtered.filter(p => p.region === filters.region);
    }
    if (filters?.search) {
      const term = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.gamertag.toLowerCase().includes(term) ||
        p.playerId.toLowerCase().includes(term)
      );
    }

    const total = filtered.length;
    const page = filters?.page ?? 1;
    const pageSize = filters?.pageSize ?? 20;
    const start = (page - 1) * pageSize;
    filtered = filtered.slice(start, start + pageSize);

    return of({ data: filtered, total }).pipe(delay(400));
  }

  getPlayerById(playerId: string): Observable<IPlayerMetrics | undefined> {
    const player = MOCK_PLAYERS.find(p => p.playerId === playerId);
    return of(player).pipe(delay(200));
  }

  getDailyActiveUsers(gameTitle: string, days: number = 30): Observable<ITimeSeriesDataPoint[]> {
    return of(MOCK_TELEMETRY.dauTimeSeries.slice(0, days)).pipe(delay(300));
  }

  getMonthlyActiveUsers(gameTitle: string, months: number = 12): Observable<ITimeSeriesDataPoint[]> {
    return of(MOCK_TELEMETRY.mauTimeSeries.slice(0, months)).pipe(delay(300));
  }

  getConcurrentUsers(gameTitle: string): Observable<ITimeSeriesDataPoint[]> {
    return of(MOCK_TELEMETRY.ccuTimeSeries).pipe(delay(200));
  }

  getRetentionData(gameTitle: string): Observable<IRetentionData[]> {
    return of(MOCK_TELEMETRY.retentionData.filter(r => r.gameTitle === gameTitle)).pipe(delay(350));
  }

  getSessionData(playerId: string, limit: number = 50): Observable<ISessionData[]> {
    return of(MOCK_TELEMETRY.sessionData.filter(s => s.playerId === playerId).slice(0, limit)).pipe(delay(250));
  }

  getSummary(gameTitle: string): Observable<IPlayerAnalyticsSummary> {
    const summary: IPlayerAnalyticsSummary = {
      dau: 1247832,
      mau: 8934521,
      ccu: 342891,
      avgSessionLength: 23.4,
      newPlayersToday: 45213,
      d1Retention: 42.3,
      d7Retention: 28.7,
      d30Retention: 15.2,
      revenue24h: 892341,
      arpdau: 0.72
    };
    return of(summary).pipe(delay(300));
  }
}
