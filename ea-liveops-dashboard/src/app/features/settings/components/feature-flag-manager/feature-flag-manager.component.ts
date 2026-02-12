import { Component, OnInit } from '@angular/core';
import { FeatureFlagAdminService } from '../../services/feature-flag-admin.service';
import { IFeatureFlag } from '../../models/settings.models';

@Component({
  selector: 'app-feature-flag-manager',
  template: `
    <div class="flag-manager">
      <div class="header">
        <h2>Feature Flags</h2>
        <mat-form-field appearance="outline">
          <mat-label>Filter by Game</mat-label>
          <mat-select [(value)]="selectedGame" (selectionChange)="onFilter()">
            <mat-option value="">All Games</mat-option>
            <mat-option *ngFor="let g of games" [value]="g">{{ g }}</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="flags-list">
        <mat-card *ngFor="let flag of filteredFlags" class="flag-card">
          <div class="flag-info">
            <div class="flag-header">
              <strong>{{ flag.name }}</strong>
              <mat-chip-list>
                <mat-chip [color]="flag.enabled ? 'primary' : 'default'" selected>{{ flag.enabled ? 'ON' : 'OFF' }}</mat-chip>
              </mat-chip-list>
            </div>
            <p class="flag-desc">{{ flag.description }}</p>
            <div class="flag-meta">
              <span>{{ flag.gameTitle }}</span>
              <span>{{ flag.percentage }}% rollout</span>
              <span>Updated {{ flag.updatedAt | date:'short' }}</span>
            </div>
          </div>
          <div class="flag-controls">
            <mat-slide-toggle [checked]="flag.enabled" (change)="toggleFlag(flag.id)"></mat-slide-toggle>
            <mat-slider [value]="flag.percentage" [max]="100" [min]="0" [step]="5" (change)="onPercentageChange(flag.id, $event.value)"></mat-slider>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .flag-manager { padding: 24px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; h2 { margin: 0; } }
    .flags-list { display: flex; flex-direction: column; gap: 12px; }
    .flag-card { padding: 16px; }
    .flag-header { display: flex; justify-content: space-between; align-items: center; }
    .flag-desc { font-size: 13px; color: #666; margin: 4px 0 8px 0; }
    .flag-meta { display: flex; gap: 16px; font-size: 12px; color: #999; }
    .flag-controls { display: flex; align-items: center; gap: 16px; margin-top: 12px; }
  `]
})
export class FeatureFlagManagerComponent implements OnInit {
  flags: IFeatureFlag[] = [];
  filteredFlags: IFeatureFlag[] = [];
  selectedGame = '';
  games = ['EA SPORTS FC 26', 'Madden NFL 26', 'Battlefield 2042', 'Apex Legends', 'The Sims 5', 'Star Wars Jedi: Survivor'];

  constructor(private flagAdmin: FeatureFlagAdminService) {}

  ngOnInit(): void {
    this.flagAdmin.getFlags().subscribe(flags => {
      this.flags = flags;
      this.filteredFlags = flags;
    });
  }

  onFilter(): void {
    this.filteredFlags = this.selectedGame
      ? this.flags.filter(f => f.gameTitle === this.selectedGame)
      : this.flags;
  }

  toggleFlag(flagId: string): void {
    this.flagAdmin.toggleFlag(flagId).subscribe(updated => {
      this.flags = this.flags.map(f => f.id === flagId ? updated : f);
      this.onFilter();
    });
  }

  onPercentageChange(flagId: string, value: number | null): void {
    if (value !== null) {
      this.flagAdmin.updateFlagPercentage(flagId, value).subscribe(updated => {
        this.flags = this.flags.map(f => f.id === flagId ? updated : f);
        this.onFilter();
      });
    }
  }
}
