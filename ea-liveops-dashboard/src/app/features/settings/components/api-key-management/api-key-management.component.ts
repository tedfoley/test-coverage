import { Component, OnInit } from '@angular/core';
import { IApiKey } from '../../models/settings.models';

const MOCK_KEYS: IApiKey[] = [
  { id: 'key-1', name: 'Production API', keyPrefix: 'ea_prod_4f8a...', createdBy: 'admin@ea.com', createdAt: new Date('2025-11-01'), lastUsed: new Date('2026-02-11'), scopes: ['read', 'write', 'deploy'], isActive: true },
  { id: 'key-2', name: 'Analytics Pipeline', keyPrefix: 'ea_pipe_9c2b...', createdBy: 'analyst@ea.com', createdAt: new Date('2025-12-15'), lastUsed: new Date('2026-02-10'), scopes: ['read', 'analytics'], isActive: true },
  { id: 'key-3', name: 'CI/CD Integration', keyPrefix: 'ea_cicd_7e1d...', createdBy: 'admin@ea.com', createdAt: new Date('2026-01-05'), lastUsed: new Date('2026-02-11'), scopes: ['read', 'write', 'deploy', 'test'], isActive: true },
  { id: 'key-4', name: 'Legacy Integration', keyPrefix: 'ea_legc_2a5f...', createdBy: 'admin@ea.com', createdAt: new Date('2025-06-01'), expiresAt: new Date('2026-06-01'), scopes: ['read'], isActive: false },
];

@Component({
  selector: 'app-api-key-management',
  template: `
    <div class="api-key-mgmt">
      <div class="header">
        <h2>API Keys</h2>
        <button mat-raised-button color="primary"><mat-icon>vpn_key</mat-icon> Generate New Key</button>
      </div>
      <div class="keys-list">
        <mat-card *ngFor="let key of keys" class="key-card" [class.inactive]="!key.isActive">
          <div class="key-info">
            <strong>{{ key.name }}</strong>
            <code class="key-prefix">{{ key.keyPrefix }}</code>
            <div class="key-meta">
              <span>Created by {{ key.createdBy }}</span>
              <span>Created {{ key.createdAt | date:'mediumDate' }}</span>
              <span *ngIf="key.lastUsed">Last used {{ key.lastUsed | date:'short' }}</span>
            </div>
            <mat-chip-list>
              <mat-chip *ngFor="let scope of key.scopes" class="scope-chip">{{ scope }}</mat-chip>
            </mat-chip-list>
          </div>
          <div class="key-actions">
            <app-status-badge [status]="key.isActive ? 'active' : 'inactive'" [customLabel]="key.isActive ? 'Active' : 'Revoked'"></app-status-badge>
            <button mat-icon-button color="warn" *ngIf="key.isActive" (click)="revokeKey(key.id)"><mat-icon>delete</mat-icon></button>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .api-key-mgmt { padding: 24px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; h2 { margin: 0; } }
    .keys-list { display: flex; flex-direction: column; gap: 12px; }
    .key-card { display: flex; justify-content: space-between; align-items: flex-start; padding: 16px; }
    .key-card.inactive { opacity: 0.6; }
    .key-prefix { background: #f5f5f5; padding: 4px 8px; border-radius: 4px; font-size: 13px; display: inline-block; margin: 4px 0; }
    .key-meta { display: flex; gap: 16px; font-size: 12px; color: #999; margin-bottom: 8px; }
    .key-actions { display: flex; align-items: center; gap: 8px; }
    .scope-chip { font-size: 11px; }
  `]
})
export class ApiKeyManagementComponent implements OnInit {
  keys: IApiKey[] = [];

  ngOnInit(): void {
    this.keys = MOCK_KEYS;
  }

  revokeKey(keyId: string): void {
    this.keys = this.keys.map(k => k.id === keyId ? { ...k, isActive: false } : k);
  }
}
