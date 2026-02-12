import { Component, Input } from '@angular/core';
import { IBugLink } from '../../models/qa.models';

@Component({
  selector: 'app-bug-link',
  template: `
    <div class="bug-links" *ngIf="bugs.length > 0">
      <h4>Linked Bugs</h4>
      <div *ngFor="let bug of bugs" class="bug-item">
        <mat-icon>bug_report</mat-icon>
        <a [href]="bug.bugUrl" target="_blank" class="bug-title">{{ bug.bugTitle }}</a>
        <app-status-badge [status]="bug.bugStatus" [customLabel]="bug.bugStatus"></app-status-badge>
        <span class="bug-id">{{ bug.bugId }}</span>
      </div>
    </div>
    <p *ngIf="bugs.length === 0" class="no-bugs">No linked bugs</p>
  `,
  styles: [`
    .bug-links h4 { margin: 0 0 8px 0; }
    .bug-item { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 13px; }
    .bug-title { color: #1976d2; text-decoration: none; }
    .bug-title:hover { text-decoration: underline; }
    .bug-id { color: #999; font-size: 12px; }
    .no-bugs { color: #999; font-size: 13px; }
  `]
})
export class BugLinkComponent {
  @Input() bugs: IBugLink[] = [];
}
