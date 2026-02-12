import { Injectable } from '@angular/core';
import { ICoverageReport, ICoverageModule } from '../models/qa.models';

export interface ICoverageGap {
  moduleName: string;
  path: string;
  lineCoverage: number;
  gap: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  estimatedEffort: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoverageAnalysisService {

  identifyCoverageGaps(report: ICoverageReport, targetCoverage: number = 80): ICoverageGap[] {
    return report.modules
      .filter(m => m.lineCoverage < targetCoverage)
      .map(m => ({
        moduleName: m.name,
        path: m.path,
        lineCoverage: m.lineCoverage,
        gap: targetCoverage - m.lineCoverage,
        priority: this.classifyPriority(m.lineCoverage),
        estimatedEffort: this.estimateEffort(m, targetCoverage)
      }))
      .sort((a, b) => b.gap - a.gap);
  }

  findLowestCoveredModules(report: ICoverageReport, count: number = 5): ICoverageModule[] {
    return [...report.modules]
      .sort((a, b) => a.lineCoverage - b.lineCoverage)
      .slice(0, count);
  }

  computeCoverageTrend(reports: ICoverageReport[]): { date: string; coverage: number }[] {
    return reports
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .map(r => ({
        date: new Date(r.timestamp).toISOString().split('T')[0],
        coverage: r.lineCoverage
      }));
  }

  computeOverallHealth(report: ICoverageReport): {
    score: number;
    grade: 'A' | 'B' | 'C' | 'D' | 'F';
    summary: string;
    criticalModules: string[];
  } {
    const weightedScore = (
      report.lineCoverage * 0.4 +
      report.branchCoverage * 0.35 +
      report.functionCoverage * 0.25
    );

    let grade: 'A' | 'B' | 'C' | 'D' | 'F';
    if (weightedScore >= 90) grade = 'A';
    else if (weightedScore >= 80) grade = 'B';
    else if (weightedScore >= 70) grade = 'C';
    else if (weightedScore >= 60) grade = 'D';
    else grade = 'F';

    const criticalModules = report.modules
      .filter(m => m.lineCoverage < 50)
      .map(m => m.name);

    let summary: string;
    if (grade === 'A' || grade === 'B') {
      summary = 'Coverage is at healthy levels across most modules';
    } else if (grade === 'C') {
      summary = 'Coverage needs improvement in several areas';
    } else {
      summary = `Critical coverage gaps detected in ${criticalModules.length} module(s)`;
    }

    return { score: Math.round(weightedScore * 10) / 10, grade, summary, criticalModules };
  }

  estimateTestsNeeded(module: ICoverageModule, targetCoverage: number): number {
    const uncoveredLines = module.totalLines - module.coveredLines;
    const targetCoveredLines = Math.ceil(module.totalLines * (targetCoverage / 100));
    const linesToCover = targetCoveredLines - module.coveredLines;
    if (linesToCover <= 0) return 0;
    const avgLinesPerTest = 15;
    return Math.ceil(linesToCover / avgLinesPerTest);
  }

  private classifyPriority(coverage: number): 'critical' | 'high' | 'medium' | 'low' {
    if (coverage < 30) return 'critical';
    if (coverage < 50) return 'high';
    if (coverage < 70) return 'medium';
    return 'low';
  }

  private estimateEffort(module: ICoverageModule, targetCoverage: number): string {
    const testsNeeded = this.estimateTestsNeeded(module, targetCoverage);
    if (testsNeeded <= 10) return '1-2 days';
    if (testsNeeded <= 30) return '3-5 days';
    if (testsNeeded <= 60) return '1-2 weeks';
    return '2+ weeks';
  }
}
