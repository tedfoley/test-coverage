import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { SettingsPageComponent } from './components/settings-page/settings-page.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { FeatureFlagManagerComponent } from './components/feature-flag-manager/feature-flag-manager.component';
import { ApiKeyManagementComponent } from './components/api-key-management/api-key-management.component';
import { NotificationPreferencesComponent } from './components/notification-preferences/notification-preferences.component';
import { AuditLogViewerComponent } from './components/audit-log-viewer/audit-log-viewer.component';

const routes: Routes = [
  { path: '', component: SettingsPageComponent },
  { path: 'users', component: UserManagementComponent },
  { path: 'feature-flags', component: FeatureFlagManagerComponent },
  { path: 'api-keys', component: ApiKeyManagementComponent },
  { path: 'notifications', component: NotificationPreferencesComponent },
  { path: 'audit-log', component: AuditLogViewerComponent }
];

@NgModule({
  declarations: [
    SettingsPageComponent,
    UserManagementComponent,
    FeatureFlagManagerComponent,
    ApiKeyManagementComponent,
    NotificationPreferencesComponent,
    AuditLogViewerComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class SettingsModule {}
