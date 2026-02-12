import { Component } from '@angular/core';

interface NotificationPref {
  category: string;
  email: boolean;
  slack: boolean;
  inApp: boolean;
}

@Component({
  selector: 'app-notification-preferences',
  template: `
    <div class="notification-prefs">
      <h2>Notification Preferences</h2>
      <table class="prefs-table">
        <thead>
          <tr><th>Event</th><th>Email</th><th>Slack</th><th>In-App</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let pref of preferences">
            <td>{{ pref.category }}</td>
            <td><mat-slide-toggle [(ngModel)]="pref.email"></mat-slide-toggle></td>
            <td><mat-slide-toggle [(ngModel)]="pref.slack"></mat-slide-toggle></td>
            <td><mat-slide-toggle [(ngModel)]="pref.inApp"></mat-slide-toggle></td>
          </tr>
        </tbody>
      </table>
      <button mat-raised-button color="primary" class="save-btn">Save Preferences</button>
    </div>
  `,
  styles: [`
    .notification-prefs { padding: 24px; max-width: 700px; h2 { margin: 0 0 16px 0; } }
    .prefs-table { width: 100%; border-collapse: collapse; th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #eee; } th { font-weight: 600; color: #666; background: #fafafa; } }
    .save-btn { margin-top: 16px; }
  `]
})
export class NotificationPreferencesComponent {
  preferences: NotificationPref[] = [
    { category: 'Deployment Started', email: true, slack: true, inApp: true },
    { category: 'Deployment Failed', email: true, slack: true, inApp: true },
    { category: 'Deployment Completed', email: false, slack: true, inApp: true },
    { category: 'Price Alert Triggered', email: true, slack: false, inApp: true },
    { category: 'Event Going Live', email: false, slack: true, inApp: true },
    { category: 'Test Suite Failed', email: true, slack: true, inApp: true },
    { category: 'Coverage Drop', email: true, slack: false, inApp: true },
    { category: 'User Login from New IP', email: true, slack: false, inApp: false },
  ];
}
