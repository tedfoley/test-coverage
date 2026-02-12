import {
  calculatePercentage,
  calculatePercentageChange,
  mean,
  median,
  standardDeviation,
  percentile,
  p95,
  p99,
  movingAverage,
  zScore,
  detectAnomalies,
  abbreviateNumber,
  formatCurrency,
  clamp,
  roundTo,
  sum,
  weightedAverage
} from './number-utils';

describe('number-utils', () => {

  describe('calculatePercentage', () => {
    it('should calculate a basic percentage', () => {
      expect(calculatePercentage(25, 100)).toBe(25);
    });

    it('should return 0 when total is 0', () => {
      expect(calculatePercentage(10, 0)).toBe(0);
    });

    it('should handle value greater than total', () => {
      expect(calculatePercentage(150, 100)).toBe(150);
    });

    it('should handle negative values', () => {
      expect(calculatePercentage(-25, 100)).toBe(-25);
    });
  });

  describe('calculatePercentageChange', () => {
    it('should calculate positive change', () => {
      expect(calculatePercentageChange(100, 150)).toBe(50);
    });

    it('should calculate negative change', () => {
      expect(calculatePercentageChange(100, 50)).toBe(-50);
    });

    it('should return 0 when both values are 0', () => {
      expect(calculatePercentageChange(0, 0)).toBe(0);
    });

    it('should return 100 when old value is 0 and new value is non-zero', () => {
      expect(calculatePercentageChange(0, 50)).toBe(100);
    });

    it('should handle negative old value', () => {
      expect(calculatePercentageChange(-100, -50)).toBe(50);
    });
  });

  describe('mean', () => {
    it('should calculate the mean of an array', () => {
      expect(mean([1, 2, 3, 4, 5])).toBe(3);
    });

    it('should return 0 for an empty array', () => {
      expect(mean([])).toBe(0);
    });

    it('should handle a single element', () => {
      expect(mean([42])).toBe(42);
    });

    it('should handle negative numbers', () => {
      expect(mean([-2, -4])).toBe(-3);
    });
  });

  describe('median', () => {
    it('should return the middle value for odd-length arrays', () => {
      expect(median([1, 3, 5])).toBe(3);
    });

    it('should return the average of two middle values for even-length arrays', () => {
      expect(median([1, 2, 3, 4])).toBe(2.5);
    });

    it('should return 0 for an empty array', () => {
      expect(median([])).toBe(0);
    });

    it('should handle a single element', () => {
      expect(median([7])).toBe(7);
    });

    it('should handle unsorted input', () => {
      expect(median([5, 1, 3])).toBe(3);
    });
  });

  describe('standardDeviation', () => {
    it('should return 0 for an empty array', () => {
      expect(standardDeviation([])).toBe(0);
    });

    it('should return 0 for identical values', () => {
      expect(standardDeviation([5, 5, 5])).toBe(0);
    });

    it('should calculate standard deviation', () => {
      const result = standardDeviation([2, 4, 4, 4, 5, 5, 7, 9]);
      expect(result).toBeCloseTo(2, 0);
    });

    it('should handle a single element', () => {
      expect(standardDeviation([10])).toBe(0);
    });
  });

  describe('percentile', () => {
    it('should return the minimum value at p=0', () => {
      expect(percentile([1, 2, 3, 4, 5], 0)).toBe(1);
    });

    it('should return the maximum value at p=100', () => {
      expect(percentile([1, 2, 3, 4, 5], 100)).toBe(5);
    });

    it('should return the median at p=50', () => {
      expect(percentile([1, 2, 3, 4, 5], 50)).toBe(3);
    });

    it('should return 0 for an empty array', () => {
      expect(percentile([], 50)).toBe(0);
    });

    it('should throw for percentile below 0', () => {
      expect(() => percentile([1, 2, 3], -1)).toThrowError('Percentile must be between 0 and 100');
    });

    it('should throw for percentile above 100', () => {
      expect(() => percentile([1, 2, 3], 101)).toThrowError('Percentile must be between 0 and 100');
    });

    it('should interpolate between values', () => {
      const result = percentile([10, 20, 30, 40], 25);
      expect(result).toBe(17.5);
    });
  });

  describe('p95', () => {
    it('should return the 95th percentile', () => {
      const values = Array.from({ length: 100 }, (_, i) => i + 1);
      expect(p95(values)).toBeCloseTo(95.05, 1);
    });
  });

  describe('p99', () => {
    it('should return the 99th percentile', () => {
      const values = Array.from({ length: 100 }, (_, i) => i + 1);
      expect(p99(values)).toBeCloseTo(99.01, 1);
    });
  });

  describe('movingAverage', () => {
    it('should calculate a moving average', () => {
      const result = movingAverage([1, 2, 3, 4, 5], 3);
      expect(result.length).toBe(3);
      expect(result[0]).toBe(2);
      expect(result[1]).toBe(3);
      expect(result[2]).toBe(4);
    });

    it('should return empty for empty array', () => {
      expect(movingAverage([], 3)).toEqual([]);
    });

    it('should return empty for window size <= 0', () => {
      expect(movingAverage([1, 2, 3], 0)).toEqual([]);
    });

    it('should return a single mean when window > array length', () => {
      const result = movingAverage([2, 4], 5);
      expect(result.length).toBe(1);
      expect(result[0]).toBe(3);
    });
  });

  describe('zScore', () => {
    it('should return 0 when std deviation is 0', () => {
      expect(zScore(5, [5, 5, 5])).toBe(0);
    });

    it('should calculate correct z-score', () => {
      const values = [10, 20, 30, 40, 50];
      const result = zScore(50, values);
      expect(result).toBeGreaterThan(1);
    });

    it('should return a negative z-score for values below the mean', () => {
      expect(zScore(10, [10, 20, 30, 40, 50])).toBeLessThan(0);
    });
  });

  describe('detectAnomalies', () => {
    it('should return no anomalies for uniform data', () => {
      expect(detectAnomalies([5, 5, 5, 5])).toEqual([]);
    });

    it('should detect outliers', () => {
      const values = [10, 10, 10, 10, 10, 100];
      const anomalies = detectAnomalies(values, 2);
      expect(anomalies.length).toBeGreaterThan(0);
      expect(anomalies[0].value).toBe(100);
    });

    it('should return empty when std is 0', () => {
      expect(detectAnomalies([3, 3, 3])).toEqual([]);
    });

    it('should respect custom threshold', () => {
      const values = [1, 2, 3, 4, 5, 20];
      const strict = detectAnomalies(values, 1);
      const loose = detectAnomalies(values, 3);
      expect(strict.length).toBeGreaterThanOrEqual(loose.length);
    });
  });

  describe('abbreviateNumber', () => {
    it('should not abbreviate numbers below 1000', () => {
      expect(abbreviateNumber(999)).toBe('999');
    });

    it('should abbreviate thousands with K', () => {
      expect(abbreviateNumber(1000)).toBe('1K');
    });

    it('should abbreviate with one decimal in K range', () => {
      expect(abbreviateNumber(1500)).toBe('1.5K');
    });

    it('should abbreviate millions with M', () => {
      expect(abbreviateNumber(1000000)).toBe('1M');
    });

    it('should not abbreviate 999999 as M', () => {
      expect(abbreviateNumber(999999)).toBe('1000K');
    });

    it('should abbreviate billions with B', () => {
      expect(abbreviateNumber(1000000000)).toBe('1B');
    });

    it('should handle negative numbers', () => {
      expect(abbreviateNumber(-500)).toBe('-500');
      expect(abbreviateNumber(-1500)).toBe('-1.5K');
    });

    it('should handle zero', () => {
      expect(abbreviateNumber(0)).toBe('0');
    });
  });

  describe('formatCurrency', () => {
    it('should format with USD symbol by default', () => {
      const result = formatCurrency(1234.5);
      expect(result).toContain('$');
      expect(result).toContain('1,234.50');
    });

    it('should format with EUR symbol', () => {
      const result = formatCurrency(1000, 'EUR');
      expect(result).toContain('€');
    });

    it('should format with GBP symbol', () => {
      expect(formatCurrency(50, 'GBP')).toContain('£');
    });

    it('should format with JPY symbol', () => {
      expect(formatCurrency(1000, 'JPY')).toContain('¥');
    });

    it('should use currency code as prefix for unknown currencies', () => {
      const result = formatCurrency(100, 'CAD');
      expect(result).toContain('CAD');
    });
  });

  describe('clamp', () => {
    it('should return value if within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it('should return min if value is below', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it('should return max if value is above', () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it('should return value if equal to min', () => {
      expect(clamp(0, 0, 10)).toBe(0);
    });

    it('should return value if equal to max', () => {
      expect(clamp(10, 0, 10)).toBe(10);
    });
  });

  describe('roundTo', () => {
    it('should round to specified decimal places', () => {
      expect(roundTo(3.14159, 2)).toBe(3.14);
    });

    it('should round to 0 decimal places', () => {
      expect(roundTo(3.7, 0)).toBe(4);
    });

    it('should handle negative numbers', () => {
      expect(roundTo(-2.555, 1)).toBe(-2.6);
    });
  });

  describe('sum', () => {
    it('should sum an array', () => {
      expect(sum([1, 2, 3, 4])).toBe(10);
    });

    it('should return 0 for empty array', () => {
      expect(sum([])).toBe(0);
    });

    it('should handle negative numbers', () => {
      expect(sum([-1, 1])).toBe(0);
    });
  });

  describe('weightedAverage', () => {
    it('should compute weighted average', () => {
      expect(weightedAverage([80, 90], [1, 3])).toBe(87.5);
    });

    it('should return 0 for empty arrays', () => {
      expect(weightedAverage([], [])).toBe(0);
    });

    it('should return 0 for mismatched lengths', () => {
      expect(weightedAverage([1, 2], [1])).toBe(0);
    });

    it('should return 0 if total weight is 0', () => {
      expect(weightedAverage([10, 20], [0, 0])).toBe(0);
    });
  });
});
