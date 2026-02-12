import { Component, OnInit } from '@angular/core';
import { UserManagementService } from '../../services/user-management.service';
import { IUserProfile } from '../../models/settings.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-user-management',
  template: `
    <div class="user-management">
      <div class="header">
        <h2>User Management</h2>
        <button mat-raised-button color="primary" (click)="showInvite = !showInvite"><mat-icon>person_add</mat-icon> Invite User</button>
      </div>

      <div *ngIf="showInvite" class="invite-form">
        <mat-form-field appearance="outline"><mat-label>Email</mat-label><input matInput [(ngModel)]="inviteEmail" type="email"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Role</mat-label>
          <mat-select [(ngModel)]="inviteRole">
            <mat-option value="admin">Admin</mat-option>
            <mat-option value="producer">Producer</mat-option>
            <mat-option value="analyst">Analyst</mat-option>
            <mat-option value="viewer">Viewer</mat-option>
          </mat-select>
        </mat-form-field>
        <button mat-raised-button color="accent" (click)="invite()">Send Invite</button>
      </div>

      <div class="users-list">
        <mat-card *ngFor="let user of users" class="user-card">
          <div class="user-info">
            <mat-icon class="avatar">account_circle</mat-icon>
            <div>
              <strong>{{ user.displayName }}</strong>
              <span class="email">{{ user.email }}</span>
            </div>
          </div>
          <div class="user-actions">
            <mat-form-field appearance="outline" class="role-select">
              <mat-select [value]="user.role" (selectionChange)="onRoleChange(user.id, $event.value)">
                <mat-option value="admin">Admin</mat-option>
                <mat-option value="producer">Producer</mat-option>
                <mat-option value="analyst">Analyst</mat-option>
                <mat-option value="viewer">Viewer</mat-option>
              </mat-select>
            </mat-form-field>
            <mat-slide-toggle [checked]="user.isActive" (change)="toggleActive(user.id)">Active</mat-slide-toggle>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .user-management { padding: 24px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; h2 { margin: 0; } }
    .invite-form { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; }
    .users-list { display: flex; flex-direction: column; gap: 8px; }
    .user-card { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; }
    .user-info { display: flex; align-items: center; gap: 12px; }
    .avatar { font-size: 40px; width: 40px; height: 40px; color: #bdbdbd; }
    .email { display: block; font-size: 12px; color: #999; }
    .user-actions { display: flex; align-items: center; gap: 16px; }
    .role-select { width: 130px; }
  `]
})
export class UserManagementComponent implements OnInit {
  users: IUserProfile[] = [];
  showInvite = false;
  inviteEmail = '';
  inviteRole: IUserProfile['role'] = 'viewer';

  constructor(
    private userMgmt: UserManagementService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.userMgmt.getUsers().subscribe(users => { this.users = users; });
  }

  onRoleChange(userId: string, role: IUserProfile['role']): void {
    this.userMgmt.updateUserRole(userId, role).subscribe(() => {
      this.notificationService.success('User role updated');
    });
  }

  toggleActive(userId: string): void {
    this.userMgmt.toggleUserActive(userId).subscribe(user => {
      this.users = this.users.map(u => u.id === userId ? user : u);
    });
  }

  invite(): void {
    if (this.inviteEmail) {
      this.userMgmt.inviteUser(this.inviteEmail, this.inviteRole).subscribe(user => {
        this.users = [...this.users, user];
        this.showInvite = false;
        this.inviteEmail = '';
        this.notificationService.success(`Invitation sent to ${user.email}`);
      });
    }
  }
}
