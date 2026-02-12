import { Component, Input, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-chart-wrapper',
  template: `
    <div class="chart-wrapper" [style.height]="height">
      <div class="chart-header" *ngIf="title">
        <h3>{{ title }}</h3>
        <span class="chart-subtitle" *ngIf="subtitle">{{ subtitle }}</span>
      </div>
      <div class="chart-container">
        <canvas #chartCanvas></canvas>
      </div>
      <div *ngIf="loading" class="chart-loading">
        <app-loading-spinner [diameter]="32"></app-loading-spinner>
      </div>
    </div>
  `,
  styles: [`
    .chart-wrapper {
      position: relative;
      background: white;
      border-radius: 8px;
      padding: 16px;
    }
    .chart-header {
      margin-bottom: 12px;
      h3 { margin: 0; font-size: 16px; font-weight: 600; }
    }
    .chart-subtitle { font-size: 12px; color: #999; }
    .chart-container { position: relative; width: 100%; height: calc(100% - 40px); }
    .chart-loading {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255,255,255,0.8);
    }
  `]
})
export class ChartWrapperComponent implements AfterViewInit, OnChanges {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  @Input() title = '';
  @Input() subtitle = '';
  @Input() height = '300px';
  @Input() loading = false;
  @Input() chartType: ChartType = 'line';
  @Input() chartData: any = { labels: [], datasets: [] };
  @Input() chartOptions: any = {};

  private chart: Chart | null = null;

  ngAfterViewInit(): void {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['chartData'] || changes['chartOptions'] || changes['chartType']) && this.chart) {
      this.updateChart();
    }
  }

  private createChart(): void {
    if (!this.chartCanvas) return;

    const config: ChartConfiguration = {
      type: this.chartType,
      data: this.chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...this.chartOptions
      }
    };

    this.chart = new Chart(this.chartCanvas.nativeElement, config);
  }

  private updateChart(): void {
    if (!this.chart) return;
    this.chart.data = this.chartData;
    if (this.chartOptions) {
      this.chart.options = { ...this.chart.options, ...this.chartOptions };
    }
    this.chart.update();
  }
}
