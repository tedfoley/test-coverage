import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeploymentApiService } from '../../services/deployment-api.service';
import { IDeployment } from '../../models/deployment.models';
import { ITableColumn } from '../../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'app-deployment-history',
  template: `
    <div class="deployment-history">
      <h2>Deployment History</h2>
      <app-data-table [columns]="columns" [data]="deployments" [loading]="loading" [pageSize]="15" (rowClick)="onRowClick($event)"></app-data-table>
    </div>
  `,
  styles: [`.deployment-history { padding: 24px; } h2 { margin: 0 0 16px 0; }`]
})
export class DeploymentHistoryComponent implements OnInit {
  deployments: IDeployment[] = [];
  loading = true;

  columns: ITableColumn[] = [
    { key: 'version', label: 'Version', sortable: true },
    { key: 'gameTitle', label: 'Game', sortable: true },
    { key: 'platform', label: 'Platform', sortable: true },
    { key: 'environment', label: 'Environment', sortable: true },
    { key: 'status', label: 'Status', sortable: true, type: 'badge' },
    { key: 'startedAt', label: 'Started', sortable: true, type: 'date' },
    { key: 'initiatedBy', label: 'Initiated By', sortable: true }
  ];

  constructor(private deploymentApi: DeploymentApiService, private router: Router) {}

  ngOnInit(): void {
    this.deploymentApi.getDeployments().subscribe(d => { this.deployments = d; this.loading = false; });
  }

  onRowClick(deployment: IDeployment): void {
    this.router.navigate(['/deployments', deployment.id]);
  }
}
