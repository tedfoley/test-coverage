import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DeploymentApiService } from '../../services/deployment-api.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-hotfix-form',
  template: `
    <div class="hotfix-form">
      <h2>Expedited Hotfix Deployment</h2>
      <mat-card class="warning-card">
        <mat-icon>warning</mat-icon>
        <span>Hotfix deployments bypass standard approval gates. Use only for critical issues.</span>
      </mat-card>
      <form [formGroup]="hotfixForm" (ngSubmit)="onSubmit()">
        <div class="form-row">
          <mat-form-field appearance="outline"><mat-label>Version</mat-label><input matInput formControlName="version" placeholder="1.2.3-hotfix.1"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Game Title</mat-label>
            <mat-select formControlName="gameTitle">
              <mat-option *ngFor="let g of games" [value]="g">{{ g }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <div class="form-row">
          <mat-form-field appearance="outline"><mat-label>Platform</mat-label>
            <mat-select formControlName="platform">
              <mat-option value="PC">PC</mat-option>
              <mat-option value="PlayStation">PlayStation</mat-option>
              <mat-option value="Xbox">Xbox</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <mat-form-field appearance="outline" class="full-width"><mat-label>Description</mat-label><textarea matInput formControlName="description" rows="3"></textarea></mat-form-field>
        <div class="form-actions">
          <button mat-button type="button" routerLink="/deployments">Cancel</button>
          <button mat-raised-button color="warn" type="submit" [disabled]="hotfixForm.invalid">Deploy Hotfix</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .hotfix-form { padding: 24px; max-width: 700px; }
    .warning-card { display: flex; align-items: center; gap: 12px; padding: 16px; background: #fff3e0; margin-bottom: 24px; mat-icon { color: #e65100; } }
    .form-row { display: flex; gap: 16px; mat-form-field { flex: 1; } }
    .full-width { width: 100%; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 16px; }
  `]
})
export class HotfixFormComponent {
  games = ['EA SPORTS FC 26', 'Madden NFL 26', 'Battlefield 2042', 'Apex Legends', 'The Sims 5'];
  hotfixForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private deploymentApi: DeploymentApiService,
    private router: Router,
    private notificationService: NotificationService
  ) {
    this.hotfixForm = this.fb.group({
      version: ['', [Validators.required]],
      gameTitle: ['', Validators.required],
      platform: ['PC', Validators.required],
      description: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.hotfixForm.valid) {
      const val = this.hotfixForm.value;
      this.deploymentApi.createDeployment({
        version: val.version,
        gameTitle: val.gameTitle,
        platform: val.platform,
        isHotfix: true,
        releaseNotes: [{ id: 'rn-1', type: 'bugfix', description: val.description, author: 'admin@ea.com' }]
      }).subscribe(() => {
        this.notificationService.success('Hotfix deployment initiated');
        this.router.navigate(['/deployments']);
      });
    }
  }
}
