import { Component, Input } from '@angular/core';
import { exportToCsv, exportToJson, IExportColumn } from '../../utils/export-utils';

@Component({
  selector: 'app-export-button',
  template: `
    <button mat-stroked-button [matMenuTriggerFor]="exportMenu">
      <mat-icon>download</mat-icon>
      Export
    </button>
    <mat-menu #exportMenu="matMenu">
      <button mat-menu-item (click)="exportAs('csv')">
        <mat-icon>table_chart</mat-icon>
        Export as CSV
      </button>
      <button mat-menu-item (click)="exportAs('json')">
        <mat-icon>code</mat-icon>
        Export as JSON
      </button>
    </mat-menu>
  `
})
export class ExportButtonComponent {
  @Input() data: any[] = [];
  @Input() columns: IExportColumn[] = [];
  @Input() filename = 'export';

  exportAs(format: 'csv' | 'json'): void {
    if (format === 'csv') {
      exportToCsv(this.data, this.columns, this.filename);
    } else {
      exportToJson(this.data, this.filename);
    }
  }
}
