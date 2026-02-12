import { Component, Input } from '@angular/core';
import { ILiveEvent } from '../../models/live-events.models';

@Component({
  selector: 'app-event-preview',
  template: `
    <mat-card class="event-preview" *ngIf="event">
      <div class="preview-header">
        <h3>In-Game Preview</h3>
        <mat-chip-list>
          <mat-chip color="primary" selected>{{ event.type }}</mat-chip>
        </mat-chip-list>
      </div>
      <div class="preview-body">
        <div class="preview-banner">
          <mat-icon>celebration</mat-icon>
          <h2>{{ event.name }}</h2>
        </div>
        <p class="preview-desc">{{ event.description }}</p>
        <div class="preview-timing">
          <mat-icon>schedule</mat-icon>
          <span>{{ event.startDate | date:'mediumDate' }} - {{ event.endDate | date:'mediumDate' }}</span>
        </div>
        <div class="preview-rewards" *ngIf="event.rewards.length > 0">
          <h4>Rewards</h4>
          <div *ngFor="let reward of event.rewards" class="reward-item">
            <mat-icon>card_giftcard</mat-icon>
            <span>{{ reward.itemName }} x{{ reward.quantity }}</span>
            <span class="reward-tier">{{ reward.tier }}</span>
          </div>
        </div>
      </div>
    </mat-card>
  `,
  styles: [`
    .event-preview { max-width: 400px; }
    .preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; h3 { margin: 0; } }
    .preview-banner { text-align: center; padding: 24px; background: linear-gradient(135deg, #1976d2, #7c4dff); color: white; border-radius: 8px; margin-bottom: 16px; mat-icon { font-size: 48px; width: 48px; height: 48px; } h2 { margin: 8px 0 0 0; } }
    .preview-desc { color: #555; font-size: 14px; }
    .preview-timing { display: flex; align-items: center; gap: 8px; color: #666; font-size: 13px; }
    .preview-rewards { margin-top: 16px; h4 { margin: 0 0 8px 0; } }
    .reward-item { display: flex; align-items: center; gap: 8px; padding: 4px 0; font-size: 13px; }
    .reward-tier { color: #999; margin-left: auto; }
  `]
})
export class EventPreviewComponent {
  @Input() event: ILiveEvent | null = null;
}
