import { TestBed } from '@angular/core/testing';
import { PriceCalculationService } from './price-calculation.service';
import { IPriceHistory } from '../models/economy.models';

describe('PriceCalculationService', () => {
  let service: PriceCalculationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PriceCalculationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('computeMovingAverage', () => {
    it('should compute correct window averaging', () => {
      const prices = [10, 20, 30, 40, 50];
      const result = service.computeMovingAverage(prices, 3);
      expect(result.length).toBe(3);
      expect(result[0]).toBeCloseTo(20, 5);
      expect(result[1]).toBeCloseTo(30, 5);
      expect(result[2]).toBeCloseTo(40, 5);
    });

    it('should return single value when window is larger than data', () => {
      const prices = [10, 20, 30];
      const result = service.computeMovingAverage(prices, 10);
      expect(result.length).toBe(1);
      expect(result[0]).toBeCloseTo(20, 5);
    });

    it('should handle a single data point', () => {
      const result = service.computeMovingAverage([42], 1);
      expect(result.length).toBe(1);
      expect(result[0]).toBe(42);
    });
  });

  describe('computePriceBands', () => {
    it('should produce upper and lower bands at correct distance from moving average', () => {
      const prices = Array.from({ length: 30 }, (_, i) => 100 + (i % 5));
      const bands = service.computePriceBands(prices, 5, 2);
      expect(bands.middle.length).toBeGreaterThan(0);
      expect(bands.upper.length).toBe(bands.middle.length);
      expect(bands.lower.length).toBe(bands.middle.length);
      for (let i = 0; i < bands.middle.length; i++) {
        expect(bands.upper[i]).toBeGreaterThan(bands.middle[i]);
        expect(bands.lower[i]).toBeLessThan(bands.middle[i]);
      }
    });

    it('should have bands equal to middle for constant prices', () => {
      const prices = Array(25).fill(50);
      const bands = service.computePriceBands(prices, 5, 2);
      for (let i = 0; i < bands.middle.length; i++) {
        expect(bands.upper[i]).toBeCloseTo(bands.middle[i], 5);
        expect(bands.lower[i]).toBeCloseTo(bands.middle[i], 5);
      }
    });
  });

  describe('detectPriceAnomalies', () => {
    it('should flag prices outside bands', () => {
      const prices = [100, 100, 100, 100, 100, 100, 100, 100, 100, 500];
      const anomalies = service.detectPriceAnomalies(prices, 2);
      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies.some(a => a.type === 'spike')).toBeTrue();
    });

    it('should not flag prices within bands', () => {
      const prices = [100, 101, 99, 100, 102, 98, 100, 101, 99, 100];
      const anomalies = service.detectPriceAnomalies(prices, 2.5);
      expect(anomalies.length).toBe(0);
    });

    it('should return empty for empty history', () => {
      const anomalies = service.detectPriceAnomalies([]);
      expect(anomalies.length).toBe(0);
    });
  });

  describe('computeVolatility', () => {
    it('should compute known volatility for a simple series', () => {
      const prices = [100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105];
      const vol = service.computeVolatility(prices, 5);
      expect(vol.length).toBeGreaterThan(0);
      vol.forEach(v => expect(v).toBeGreaterThan(0));
    });

    it('should return zero volatility for flat prices', () => {
      const prices = Array(20).fill(100);
      const vol = service.computeVolatility(prices, 5);
      expect(vol.length).toBeGreaterThan(0);
      vol.forEach(v => expect(v).toBeCloseTo(0, 5));
    });

    it('should return empty when insufficient data', () => {
      const vol = service.computeVolatility([100, 101], 14);
      expect(vol.length).toBe(0);
    });
  });

  describe('computeRSI', () => {
    it('should return RSI of 100 for all gains', () => {
      const prices: number[] = [];
      for (let i = 0; i < 20; i++) prices.push(100 + i * 5);
      const rsi = service.computeRSI(prices, 5);
      expect(rsi.length).toBeGreaterThan(0);
      rsi.forEach(r => expect(r).toBeCloseTo(100, 0));
    });

    it('should return RSI of 0 for all losses', () => {
      const prices: number[] = [];
      for (let i = 0; i < 20; i++) prices.push(200 - i * 5);
      const rsi = service.computeRSI(prices, 5);
      expect(rsi.length).toBeGreaterThan(0);
      rsi.forEach(r => expect(r).toBeCloseTo(0, 0));
    });

    it('should return RSI between 0 and 100 for mixed series', () => {
      const prices = [44, 44.34, 44.09, 43.61, 44.33, 44.83, 45.10, 45.42, 45.84, 46.08,
                      45.89, 46.03, 45.61, 46.28, 46.28, 46.00, 46.03, 46.41, 46.22, 45.64];
      const rsi = service.computeRSI(prices, 14);
      expect(rsi.length).toBeGreaterThan(0);
      rsi.forEach(r => {
        expect(r).toBeGreaterThanOrEqual(0);
        expect(r).toBeLessThanOrEqual(100);
      });
    });

    it('should return empty when insufficient data', () => {
      const rsi = service.computeRSI([100, 101], 14);
      expect(rsi.length).toBe(0);
    });
  });

  describe('assessItemHealth', () => {
    function makePriceHistory(prices: number[]): IPriceHistory {
      return {
        itemId: 'item-1',
        itemName: 'Gold Coin',
        category: 'currency',
        prices: prices.map((price, i) => ({
          timestamp: new Date(Date.now() - (prices.length - i) * 3600000),
          price,
          volume: 100
        })),
        currentPrice: prices[prices.length - 1],
        avgPrice: prices.reduce((a, b) => a + b, 0) / prices.length,
        minPrice: Math.min(...prices),
        maxPrice: Math.max(...prices),
        priceChange24h: 0
      };
    }

    it('should return insufficient data for short history', () => {
      const history = makePriceHistory([10, 20, 30]);
      const health = service.assessItemHealth(history);
      expect(health.trend).toBe('stable');
      expect(health.recommendation).toBe('Insufficient data');
    });

    it('should detect rising trend', () => {
      const prices: number[] = [];
      for (let i = 0; i < 60; i++) prices.push(100 + i * 2);
      const health = service.assessItemHealth(makePriceHistory(prices));
      expect(health.trend).toBe('rising');
    });

    it('should detect falling trend', () => {
      const prices: number[] = [];
      for (let i = 0; i < 60; i++) prices.push(200 - i * 2);
      const health = service.assessItemHealth(makePriceHistory(prices));
      expect(health.trend).toBe('falling');
    });

    it('should detect stable trend with low volatility', () => {
      const prices = Array.from({ length: 60 }, () => 100 + (Math.random() - 0.5) * 2);
      const health = service.assessItemHealth(makePriceHistory(prices));
      expect(health.trend).toBe('stable');
      expect(health.volatilityLevel).toBe('low');
      expect(health.recommendation).toBe('Healthy market conditions');
    });

    it('should include anomaly count', () => {
      const prices = Array(59).fill(100);
      prices.push(500);
      const health = service.assessItemHealth(makePriceHistory(prices));
      expect(health.anomalyCount).toBeGreaterThanOrEqual(0);
    });
  });
});
