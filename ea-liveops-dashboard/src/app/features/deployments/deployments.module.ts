import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { DeploymentDashboardComponent } from './components/deployment-dashboard/deployment-dashboard.component';
import { DeploymentPipelineComponent } from './components/deployment-pipeline/deployment-pipeline.component';
import { RolloutConfigComponent } from './components/rollout-config/rollout-config.component';
import { DeploymentHistoryComponent } from './components/deployment-history/deployment-history.component';
import { HotfixFormComponent } from './components/hotfix-form/hotfix-form.component';
import { ReleaseNotesComponent } from './components/release-notes/release-notes.component';

const routes: Routes = [
  { path: '', component: DeploymentDashboardComponent },
  { path: 'history', component: DeploymentHistoryComponent },
  { path: 'new', component: HotfixFormComponent },
  { path: ':id/rollout', component: RolloutConfigComponent },
  { path: ':id', component: DeploymentDashboardComponent }
];

@NgModule({
  declarations: [
    DeploymentDashboardComponent,
    DeploymentPipelineComponent,
    RolloutConfigComponent,
    DeploymentHistoryComponent,
    HotfixFormComponent,
    ReleaseNotesComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class DeploymentsModule {}
