import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/analytics', pathMatch: 'full' },
  {
    path: 'analytics',
    loadChildren: () => import('./features/player-analytics/player-analytics.module').then(m => m.PlayerAnalyticsModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'events',
    loadChildren: () => import('./features/live-events/live-events.module').then(m => m.LiveEventsModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'economy',
    loadChildren: () => import('./features/economy/economy.module').then(m => m.EconomyModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'deployments',
    loadChildren: () => import('./features/deployments/deployments.module').then(m => m.DeploymentsModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'qa',
    loadChildren: () => import('./features/qa/qa.module').then(m => m.QaModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'settings',
    loadChildren: () => import('./features/settings/settings.module').then(m => m.SettingsModule),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/analytics' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
