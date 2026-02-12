import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  template: `<span class="status-badge" [ngClass]="statusClass">{{ displayText }}</span>`,
  styleUrls: ['./status-badge.component.scss']
})
export class StatusBadgeComponent {
  @Input() status = '';
  @Input() customLabel = '';

  get displayText(): string {
    return this.customLabel || this.status;
  }

  get statusClass(): string {
    const normalized = this.status.toLowerCase().replace(/\s+/g, '-');
    return `status-${normalized}`;
  }
}
