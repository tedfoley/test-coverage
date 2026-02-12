import { Component, OnInit } from '@angular/core';
import { SettingsApiService } from '../../services/settings-api.service';
import { IAuditEntry } from '../../models/settings.models';
import { ITableColumn } from '../../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'app-audit-log-viewer',
  template: `
    <div class="audit-log">
      <h2>Audit Log</h2>
      <div class="filters">
        <mat-form-field appearance="outline">
          <mat-label>Filter by Action</mat-label>
          <mat-select [(value)]="selectedAction" (selectionChange)="onFilter()">
            <mat-option value="">All Actions</mat-option>
            <mat-option *ngFor="let a of actions" [value]="a">{{ a }}</mat-option>
          </mat-select>
        </mat-form-field>
      </div>
      <app-data-table [columns]="columns" [data]="filteredEntries" [loading]="loading" [pageSize]="20"></app-data-table>
    </div>
  `,
  styles: [`
    .audit-log { padding: 24px; h2 { margin: 0 0 16px 0; } }
    .filters { margin-bottom: 16px; }
  `]
})
export class AuditLogViewerComponent implements OnInit {
  entries: IAuditEntry[] = [];
  filteredEntries: IAuditEntry[] = [];
  loading = true;
  selectedAction = '';
  actions = ['CREATE', 'UPDATE', 'DELETE', 'DEPLOY', 'ROLLBACK', 'EXPORT', 'VIEW'];

  columns: ITableColumn[] = [
    { key: 'timestamp', label: 'Time', sortable: true, type: 'date' },
    { key: 'userEmail', label: 'User', sortable: true },
    { key: 'action', label: 'Action', sortable: true },
    { key: 'resource', label: 'Resource', sortable: true },
    { key: 'details', label: 'Details' },
    { key: 'ipAddress', label: 'IP' }
  ];

  constructor(private settingsApi: SettingsApiService) {}

  ngOnInit(): void {
    this.settingsApi.getAuditLog().subscribe(entries => {
      this.entries = entries;
      this.filteredEntries = entries;
      this.loading = false;
    });
  }

  onFilter(): void {
    this.filteredEntries = this.selectedAction
      ? this.entries.filter(e => e.action === this.selectedAction)
      : this.entries;
  }
}
