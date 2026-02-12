import { Component, Input } from '@angular/core';
import { IDeployment, IPipelineStage } from '../../models/deployment.models';

@Component({
  selector: 'app-deployment-pipeline',
  template: `
    <mat-card class="pipeline-card" *ngIf="deployment">
      <mat-card-header>
        <mat-card-title>Deployment Pipeline</mat-card-title>
        <mat-card-subtitle>{{ deployment.gameTitle }} v{{ deployment.version }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div class="pipeline">
          <div *ngFor="let stage of deployment.stages; let i = index; let last = last" class="pipeline-stage" [ngClass]="'stage-' + stage.status">
            <div class="stage-indicator">
              <mat-icon *ngIf="stage.status === 'passed'">check_circle</mat-icon>
              <mat-icon *ngIf="stage.status === 'failed'">cancel</mat-icon>
              <mat-icon *ngIf="stage.status === 'running'">sync</mat-icon>
              <mat-icon *ngIf="stage.status === 'pending'">radio_button_unchecked</mat-icon>
              <mat-icon *ngIf="stage.status === 'skipped'">skip_next</mat-icon>
            </div>
            <div class="stage-info">
              <span class="stage-name">{{ stage.name }}</span>
              <span class="stage-status">{{ stage.status }}</span>
            </div>
            <div *ngIf="!last" class="stage-connector"></div>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .pipeline { display: flex; align-items: center; gap: 0; padding: 16px 0; overflow-x: auto; }
    .pipeline-stage { display: flex; flex-direction: column; align-items: center; min-width: 100px; position: relative; }
    .stage-indicator { margin-bottom: 8px; mat-icon { font-size: 32px; width: 32px; height: 32px; } }
    .stage-info { text-align: center; }
    .stage-name { font-size: 13px; font-weight: 600; display: block; }
    .stage-status { font-size: 11px; color: #999; text-transform: capitalize; }
    .stage-connector { position: absolute; top: 16px; right: -24px; width: 48px; height: 2px; background: #e0e0e0; }
    .stage-passed .stage-indicator mat-icon { color: #4caf50; }
    .stage-failed .stage-indicator mat-icon { color: #f44336; }
    .stage-running .stage-indicator mat-icon { color: #1976d2; animation: spin 1s linear infinite; }
    .stage-pending .stage-indicator mat-icon { color: #bdbdbd; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `]
})
export class DeploymentPipelineComponent {
  @Input() deployment: IDeployment | null = null;
}
