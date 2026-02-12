import { Injectable } from '@angular/core';
import { IPriceHistory } from '../models/economy.models';
import { mean, standardDeviation, movingAverage, zScore, detectAnomalies, percentile } from '../../../shared/utils/number-utils';

@Injectable({
  providedIn: 'root'
})
export class PriceCalculationService {

  computeMovingAverage(prices: number[], windowSize: number): number[] {
    return movingAverage(prices, windowSize);
  }

  computePriceBands(prices: number[], windowSize: number = 20, numStdDevs: number = 2): {
    upper: number[];
    middle: number[];
    lower: number[];
  } {
    const ma = movingAverage(prices, windowSize);
    const upper: number[] = [];
    const lower: number[] = [];

    for (let i = windowSize - 1; i < prices.length; i++) {
      const window = prices.slice(i - windowSize + 1, i + 1);
      const std = standardDeviation(window);
      const idx = i - windowSize + 1;
      upper.push(ma[idx] + numStdDevs * std);
      lower.push(ma[idx] - numStdDevs * std);
    }

    return { upper, middle: ma, lower };
  }

  detectPriceAnomalies(prices: number[], threshold: number = 2.5): {
    index: number;
    price: number;
    zScore: number;
    type: 'spike' | 'crash';
  }[] {
    const anomalies = detectAnomalies(prices, threshold);
    return anomalies.map(a => ({
      index: a.index,
      price: a.value,
      zScore: a.zScore,
      type: a.zScore > 0 ? 'spike' as const : 'crash' as const
    }));
  }

  computeVolatility(prices: number[], windowSize: number = 14): number[] {
    if (prices.length < windowSize + 1) return [];

    const returns: number[] = [];
    for (let i = 1; i < prices.length; i++) {
      if (prices[i - 1] === 0) {
        returns.push(0);
      } else {
        returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
      }
    }

    const volatility: number[] = [];
    for (let i = windowSize - 1; i < returns.length; i++) {
      const window = returns.slice(i - windowSize + 1, i + 1);
      volatility.push(standardDeviation(window) * Math.sqrt(252));
    }

    return volatility;
  }

  computeRSI(prices: number[], period: number = 14): number[] {
    if (prices.length < period + 1) return [];

    const rsi: number[] = [];
    const gains: number[] = [];
    const losses: number[] = [];

    for (let i = 1; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1];
      gains.push(change > 0 ? change : 0);
      losses.push(change < 0 ? Math.abs(change) : 0);
    }

    let avgGain = mean(gains.slice(0, period));
    let avgLoss = mean(losses.slice(0, period));

    for (let i = period; i < gains.length; i++) {
      avgGain = (avgGain * (period - 1) + gains[i]) / period;
      avgLoss = (avgLoss * (period - 1) + losses[i]) / period;

      if (avgLoss === 0) {
        rsi.push(100);
      } else {
        const rs = avgGain / avgLoss;
        rsi.push(100 - (100 / (1 + rs)));
      }
    }

    return rsi;
  }

  assessItemHealth(priceHistory: IPriceHistory): {
    trend: 'rising' | 'falling' | 'stable';
    volatilityLevel: 'low' | 'medium' | 'high';
    anomalyCount: number;
    recommendation: string;
  } {
    const prices = priceHistory.prices.map(p => p.price);
    if (prices.length < 10) {
      return { trend: 'stable', volatilityLevel: 'low', anomalyCount: 0, recommendation: 'Insufficient data' };
    }

    const recentPrices = prices.slice(-30);
    const olderPrices = prices.slice(-60, -30);

    const recentAvg = mean(recentPrices);
    const olderAvg = olderPrices.length > 0 ? mean(olderPrices) : recentAvg;
    const changePct = olderAvg !== 0 ? ((recentAvg - olderAvg) / olderAvg) * 100 : 0;

    let trend: 'rising' | 'falling' | 'stable';
    if (changePct > 5) trend = 'rising';
    else if (changePct < -5) trend = 'falling';
    else trend = 'stable';

    const volatility = standardDeviation(recentPrices) / recentAvg;
    let volatilityLevel: 'low' | 'medium' | 'high';
    if (volatility < 0.1) volatilityLevel = 'low';
    else if (volatility < 0.25) volatilityLevel = 'medium';
    else volatilityLevel = 'high';

    const anomalies = this.detectPriceAnomalies(prices);

    let recommendation: string;
    if (trend === 'rising' && volatilityLevel === 'high') {
      recommendation = 'Price bubble risk — consider adding currency sinks';
    } else if (trend === 'falling' && volatilityLevel === 'high') {
      recommendation = 'Market crash detected — consider supply adjustment';
    } else if (trend === 'stable' && volatilityLevel === 'low') {
      recommendation = 'Healthy market conditions';
    } else {
      recommendation = 'Monitor closely — moderate market activity';
    }

    return { trend, volatilityLevel, anomalyCount: anomalies.length, recommendation };
  }
}
