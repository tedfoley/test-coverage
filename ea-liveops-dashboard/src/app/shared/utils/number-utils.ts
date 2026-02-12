export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return (value / total) * 100;
}

export function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue === 0 ? 0 : 100;
  return ((newValue - oldValue) / Math.abs(oldValue)) * 100;
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function standardDeviation(values: number[]): number {
  if (values.length === 0) return 0;
  const avg = mean(values);
  const squareDiffs = values.map(value => Math.pow(value - avg, 2));
  const avgSquareDiff = mean(squareDiffs);
  return Math.sqrt(avgSquareDiff);
}

export function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0;
  if (p < 0 || p > 100) throw new Error('Percentile must be between 0 and 100');

  const sorted = [...values].sort((a, b) => a - b);
  const index = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);

  if (lower === upper) return sorted[lower];

  const weight = index - lower;
  return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

export function p95(values: number[]): number {
  return percentile(values, 95);
}

export function p99(values: number[]): number {
  return percentile(values, 99);
}

export function movingAverage(values: number[], windowSize: number): number[] {
  if (values.length === 0 || windowSize <= 0) return [];
  if (windowSize > values.length) return [mean(values)];

  const result: number[] = [];
  for (let i = windowSize - 1; i < values.length; i++) {
    const window = values.slice(i - windowSize + 1, i + 1);
    result.push(mean(window));
  }
  return result;
}

export function zScore(value: number, values: number[]): number {
  const avg = mean(values);
  const std = standardDeviation(values);
  if (std === 0) return 0;
  return (value - avg) / std;
}

export function detectAnomalies(values: number[], threshold: number = 2): { index: number; value: number; zScore: number }[] {
  const anomalies: { index: number; value: number; zScore: number }[] = [];
  const avg = mean(values);
  const std = standardDeviation(values);

  if (std === 0) return anomalies;

  values.forEach((value, index) => {
    const z = (value - avg) / std;
    if (Math.abs(z) > threshold) {
      anomalies.push({ index, value, zScore: z });
    }
  });

  return anomalies;
}

export function abbreviateNumber(value: number): string {
  if (Math.abs(value) < 1000) return value.toString();
  if (Math.abs(value) < 1000000) return (value / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  if (Math.abs(value) < 1000000000) return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  return (value / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
}

export function formatCurrency(value: number, currency: string = 'USD'): string {
  const symbols: Record<string, string> = {
    'USD': '$',
    'EUR': '€',
    'GBP': '£',
    'JPY': '¥'
  };
  const symbol = symbols[currency] || currency + ' ';
  return `${symbol}${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export function sum(values: number[]): number {
  return values.reduce((acc, val) => acc + val, 0);
}

export function weightedAverage(values: number[], weights: number[]): number {
  if (values.length !== weights.length || values.length === 0) return 0;
  const totalWeight = sum(weights);
  if (totalWeight === 0) return 0;
  return values.reduce((acc, val, i) => acc + val * weights[i], 0) / totalWeight;
}
