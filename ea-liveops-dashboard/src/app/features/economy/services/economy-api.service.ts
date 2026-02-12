import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IEconomyMetrics, ICurrencyFlow, IMarketTransaction, IPriceHistory, IPriceAlert } from '../models/economy.models';
import { MOCK_ECONOMY } from '../../../mocks/mock-economy';

@Injectable({
  providedIn: 'root'
})
export class EconomyApiService {

  getEconomyMetrics(gameTitle: string): Observable<IEconomyMetrics> {
    const metrics = MOCK_ECONOMY.metrics.find(m => m.gameTitle === gameTitle) || MOCK_ECONOMY.metrics[0];
    return of(metrics).pipe(delay(300));
  }

  getCurrencyFlows(gameTitle: string, days: number = 30): Observable<ICurrencyFlow[]> {
    return of(MOCK_ECONOMY.currencyFlows.slice(0, days * 5)).pipe(delay(350));
  }

  getMarketTransactions(filters?: { gameTitle?: string; category?: string; limit?: number }): Observable<IMarketTransaction[]> {
    let transactions = [...MOCK_ECONOMY.transactions];
    if (filters?.gameTitle) {
      transactions = transactions.filter(t => t.gameTitle === filters.gameTitle);
    }
    if (filters?.category) {
      transactions = transactions.filter(t => t.category === filters.category);
    }
    const limit = filters?.limit ?? 50;
    return of(transactions.slice(0, limit)).pipe(delay(300));
  }

  getPriceHistory(gameTitle: string): Observable<IPriceHistory[]> {
    return of(MOCK_ECONOMY.priceHistories).pipe(delay(400));
  }

  getPriceAlerts(): Observable<IPriceAlert[]> {
    return of(MOCK_ECONOMY.priceAlerts).pipe(delay(200));
  }

  createPriceAlert(alert: Partial<IPriceAlert>): Observable<IPriceAlert> {
    const newAlert: IPriceAlert = {
      id: 'alert-' + Date.now(),
      itemId: alert.itemId ?? '',
      itemName: alert.itemName ?? '',
      condition: alert.condition ?? 'above',
      threshold: alert.threshold ?? 0,
      enabled: true,
      createdBy: 'admin@ea.com',
      gameTitle: alert.gameTitle ?? ''
    };
    return of(newAlert).pipe(delay(200));
  }
}
