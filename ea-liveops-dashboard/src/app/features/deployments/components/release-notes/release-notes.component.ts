import { Component, Input } from '@angular/core';
import { IReleaseNote } from '../../models/deployment.models';

@Component({
  selector: 'app-release-notes',
  template: `
    <mat-card class="release-notes">
      <mat-card-header>
        <mat-card-title>Release Notes</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div *ngFor="let note of notes" class="note-item">
          <mat-icon [ngClass]="'note-' + note.type">{{ getIcon(note.type) }}</mat-icon>
          <div class="note-content">
            <span class="note-type">{{ note.type }}</span>
            <p>{{ note.description }}</p>
            <span class="note-meta" *ngIf="note.jiraTicket">{{ note.jiraTicket }}</span>
          </div>
        </div>
        <p *ngIf="notes.length === 0" class="empty">No release notes</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .note-item { display: flex; gap: 12px; padding: 8px 0; border-bottom: 1px solid #eee; }
    .note-item:last-child { border-bottom: none; }
    .note-content { flex: 1; }
    .note-type { font-size: 11px; text-transform: uppercase; font-weight: 600; color: #666; }
    .note-content p { margin: 4px 0; font-size: 14px; }
    .note-meta { font-size: 12px; color: #1976d2; }
    .note-feature { color: #1976d2; }
    .note-bugfix { color: #f44336; }
    .note-improvement { color: #4caf50; }
    .note-breaking { color: #ff9800; }
    .empty { color: #999; text-align: center; }
  `]
})
export class ReleaseNotesComponent {
  @Input() notes: IReleaseNote[] = [];

  getIcon(type: string): string {
    const icons: Record<string, string> = { 'feature': 'star', 'bugfix': 'bug_report', 'improvement': 'trending_up', 'breaking': 'warning' };
    return icons[type] || 'notes';
  }
}
