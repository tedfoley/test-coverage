import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeploymentApiService } from '../../services/deployment-api.service';
import { IDeployment } from '../../models/deployment.models';

@Component({
  selector: 'app-deployment-dashboard',
  templateUrl: './deployment-dashboard.component.html',
  styleUrls: ['./deployment-dashboard.component.scss']
})
export class DeploymentDashboardComponent implements OnInit {
  deployments: IDeployment[] = [];
  activeDeployments: IDeployment[] = [];
  loading = true;
  selectedGame = '';

  statusCounts = { pending: 0, inProgress: 0, completed: 0, failed: 0 };

  constructor(
    private deploymentApi: DeploymentApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDeployments();
  }

  onRowClick(deployment: IDeployment): void {
    this.router.navigate(['/deployments', deployment.id]);
  }

  onNewDeployment(): void {
    this.router.navigate(['/deployments/new']);
  }

  private loadDeployments(): void {
    this.loading = true;
    this.deploymentApi.getDeployments().subscribe(deployments => {
      this.deployments = deployments;
      this.activeDeployments = deployments.filter(d =>
        ['in-progress', 'canary', 'rolling', 'pending'].includes(d.status)
      );
      this.statusCounts = {
        pending: deployments.filter(d => d.status === 'pending').length,
        inProgress: deployments.filter(d => ['in-progress', 'canary', 'rolling'].includes(d.status)).length,
        completed: deployments.filter(d => d.status === 'completed').length,
        failed: deployments.filter(d => d.status === 'failed' || d.status === 'rolled-back').length
      };
      this.loading = false;
    });
  }
}
