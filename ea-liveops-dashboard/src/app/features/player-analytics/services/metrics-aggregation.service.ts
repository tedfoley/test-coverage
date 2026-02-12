import { Injectable } from '@angular/core';
import { ITimeSeriesDataPoint, IRetentionData, IPlayerMetrics } from '../models/player-analytics.models';
import { mean, median, percentile, movingAverage, standardDeviation } from '../../../shared/utils/number-utils';
import { groupBy } from '../../../shared/utils/array-utils';

@Injectable({
  providedIn: 'root'
})
export class MetricsAggregationService {

  computeRetentionRates(rawData: { cohortDate: Date; daysSinceJoin: number; activeCount: number; cohortSize: number }[]): IRetentionData[] {
    const grouped = groupBy(rawData, item => item.cohortDate.toISOString().split('T')[0]);

    return Object.entries(grouped).map(([dateStr, entries]) => {
      const cohortSize = entries[0]?.cohortSize ?? 0;
      const getRate = (day: number): number => {
        const entry = entries.find(e => e.daysSinceJoin === day);
        return entry ? (entry.activeCount / cohortSize) * 100 : 0;
      };

      return {
        cohortDate: new Date(dateStr),
        cohortSize,
        d1: getRate(1),
        d3: getRate(3),
        d7: getRate(7),
        d14: getRate(14),
        d30: getRate(30),
        d60: getRate(60),
        d90: getRate(90),
        gameTitle: ''
      };
    });
  }

  computeRollup(dataPoints: ITimeSeriesDataPoint[], windowSize: number): ITimeSeriesDataPoint[] {
    if (dataPoints.length === 0) return [];

    const values = dataPoints.map(dp => dp.value);
    const rolledUp = movingAverage(values, windowSize);

    return rolledUp.map((value, index) => ({
      timestamp: dataPoints[index + windowSize - 1].timestamp,
      value: Math.round(value * 100) / 100,
      label: `${windowSize}-day MA`
    }));
  }

  computePercentiles(dataPoints: ITimeSeriesDataPoint[]): { p50: number; p75: number; p90: number; p95: number; p99: number } {
    const values = dataPoints.map(dp => dp.value);
    return {
      p50: percentile(values, 50),
      p75: percentile(values, 75),
      p90: percentile(values, 90),
      p95: percentile(values, 95),
      p99: percentile(values, 99)
    };
  }

  computeCohortBreakdown(players: IPlayerMetrics[], groupByField: 'region' | 'platform' | 'spendTier'): { group: string; count: number; avgPlaytime: number; avgSpend: number; percentage: number }[] {
    const total = players.length;
    if (total === 0) return [];

    const grouped = groupBy(players, groupByField);

    return Object.entries(grouped).map(([group, groupPlayers]) => ({
      group,
      count: groupPlayers.length,
      avgPlaytime: mean(groupPlayers.map(p => p.totalPlayTimeHours || p.totalPlaytime || 0)),
      avgSpend: mean(groupPlayers.map(p => p.totalSpend || 0)),
      percentage: (groupPlayers.length / total) * 100
    })).sort((a, b) => b.count - a.count);
  }

  computeSessionStatistics(sessions: { duration: number }[]): {
    mean: number; median: number; stdDev: number; p95: number;
    min: number; max: number; total: number;
  } {
    const durations = sessions.map(s => s.duration);
    return {
      mean: mean(durations),
      median: median(durations),
      stdDev: standardDeviation(durations),
      p95: percentile(durations, 95),
      min: Math.min(...durations),
      max: Math.max(...durations),
      total: durations.length
    };
  }

  computeHourlyDistribution(sessions: { startTime: Date }[]): number[] {
    const hourCounts = new Array(24).fill(0);
    sessions.forEach(session => {
      const hour = new Date(session.startTime).getHours();
      hourCounts[hour]++;
    });
    return hourCounts;
  }

  computeGrowthRate(dataPoints: ITimeSeriesDataPoint[]): number {
    if (dataPoints.length < 2) return 0;
    const first = dataPoints[0].value;
    const last = dataPoints[dataPoints.length - 1].value;
    if (first === 0) return 0;
    return ((last - first) / first) * 100;
  }

  // TODO: add error handling for edge case when all values are zero
  computeWeekOverWeekChange(dataPoints: ITimeSeriesDataPoint[]): number {
    if (dataPoints.length < 14) return 0;
    const thisWeek = dataPoints.slice(-7);
    const lastWeek = dataPoints.slice(-14, -7);
    const thisWeekAvg = mean(thisWeek.map(d => d.value));
    const lastWeekAvg = mean(lastWeek.map(d => d.value));
    if (lastWeekAvg === 0) return 0;
    return ((thisWeekAvg - lastWeekAvg) / lastWeekAvg) * 100;
  }
}
