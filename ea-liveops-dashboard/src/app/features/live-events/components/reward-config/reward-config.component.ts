import { Component, Input } from '@angular/core';
import { IRewardConfig } from '../../models/live-events.models';

@Component({
  selector: 'app-reward-config',
  template: `
    <mat-card class="reward-config-card">
      <mat-card-header>
        <mat-card-title>Reward Configuration</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <table class="reward-table" *ngIf="rewards.length > 0">
          <thead>
            <tr>
              <th>Tier</th>
              <th>Item</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Probability</th>
              <th>Max Claims</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let reward of rewards">
              <td><strong>{{ reward.tier || reward.rarity }}</strong></td>
              <td>{{ reward.itemName || reward.name }}</td>
              <td><app-status-badge [status]="reward.itemType || reward.type || ''"></app-status-badge></td>
              <td>{{ reward.quantity | number }}</td>
              <td>{{ reward.probability }}%</td>
              <td>{{ reward.maxClaims ? (reward.maxClaims | number) : 'Unlimited' }}</td>
            </tr>
          </tbody>
        </table>
        <p *ngIf="rewards.length === 0" class="no-rewards">No rewards configured</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .reward-table { width: 100%; border-collapse: collapse; }
    .reward-table th, .reward-table td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 13px; }
    .reward-table th { font-weight: 600; color: #666; }
    .no-rewards { color: #999; text-align: center; padding: 24px; }
  `]
})
export class RewardConfigComponent {
  @Input() rewards: IRewardConfig[] = [];
  @Input() readonly = false;
}
