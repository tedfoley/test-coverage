import { Injectable } from '@angular/core';
import { ICurrencyFlow, IEconomyMetrics } from '../models/economy.models';
import { groupBy } from '../../../shared/utils/array-utils';
import { mean } from '../../../shared/utils/number-utils';

@Injectable({
  providedIn: 'root'
})
export class CurrencyBalanceService {

  computeNetFlow(flows: ICurrencyFlow[]): { date: string; inflow: number; outflow: number; net: number }[] {
    const grouped = groupBy(flows, f => new Date(f.timestamp).toISOString().split('T')[0]);

    return Object.entries(grouped).map(([date, dayFlows]) => {
      const inflow = dayFlows
        .filter(f => f.type === 'inflow')
        .reduce((sum, f) => sum + f.amount, 0);
      const outflow = dayFlows
        .filter(f => f.type === 'outflow')
        .reduce((sum, f) => sum + f.amount, 0);
      return { date, inflow, outflow, net: inflow - outflow };
    }).sort((a, b) => a.date.localeCompare(b.date));
  }

  computeSinkSourceRatio(flows: ICurrencyFlow[]): {
    ratio: number;
    totalSources: number;
    totalSinks: number;
    healthy: boolean;
    recommendation: string;
  } {
    const totalSources = flows
      .filter(f => f.type === 'inflow')
      .reduce((sum, f) => sum + f.amount, 0);
    const totalSinks = flows
      .filter(f => f.type === 'outflow')
      .reduce((sum, f) => sum + f.amount, 0);

    const ratio = totalSinks === 0 ? Infinity : totalSources / totalSinks;

    let healthy: boolean;
    let recommendation: string;

    if (ratio >= 0.9 && ratio <= 1.1) {
      healthy = true;
      recommendation = 'Economy is well balanced';
    } else if (ratio > 1.1 && ratio <= 1.3) {
      healthy = false;
      recommendation = 'Slight inflation risk — consider adding more currency sinks';
    } else if (ratio > 1.3) {
      healthy = false;
      recommendation = 'High inflation risk — urgent need for currency sinks';
    } else if (ratio < 0.9 && ratio >= 0.7) {
      healthy = false;
      recommendation = 'Slight deflation — consider increasing currency sources';
    } else {
      healthy = false;
      recommendation = 'Severe deflation — players may be unable to participate in economy';
    }

    return { ratio, totalSources, totalSinks, healthy, recommendation };
  }

  computeFlowByCategory(flows: ICurrencyFlow[]): { category: string; inflow: number; outflow: number; percentage: number }[] {
    const grouped = groupBy(flows, 'category');
    const total = flows.reduce((sum, f) => sum + f.amount, 0);

    return Object.entries(grouped).map(([category, catFlows]) => {
      const inflow = catFlows.filter(f => f.type === 'inflow').reduce((sum, f) => sum + f.amount, 0);
      const outflow = catFlows.filter(f => f.type === 'outflow').reduce((sum, f) => sum + f.amount, 0);
      const categoryTotal = inflow + outflow;
      return {
        category,
        inflow,
        outflow,
        percentage: total > 0 ? (categoryTotal / total) * 100 : 0
      };
    });
  }

  projectInflation(flows: ICurrencyFlow[], daysToProject: number = 30): number[] {
    const netFlows = this.computeNetFlow(flows);
    if (netFlows.length < 7) return [];

    const recentNets = netFlows.slice(-14).map(f => f.net);
    const avgDailyInflation = mean(recentNets);

    let cumulative = 0;
    const projections: number[] = [];
    for (let i = 0; i < daysToProject; i++) {
      cumulative += avgDailyInflation;
      projections.push(cumulative);
    }
    return projections;
  }
}
