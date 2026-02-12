import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { AnalyticsDashboardComponent } from './components/analytics-dashboard/analytics-dashboard.component';
import { PlayerCountChartComponent } from './components/player-count-chart/player-count-chart.component';
import { RetentionFunnelComponent } from './components/retention-funnel/retention-funnel.component';
import { CohortAnalysisComponent } from './components/cohort-analysis/cohort-analysis.component';
import { SessionHeatmapComponent } from './components/session-heatmap/session-heatmap.component';
import { PlayerSearchComponent } from './components/player-search/player-search.component';
import { PlayerDetailComponent } from './components/player-detail/player-detail.component';

const routes: Routes = [
  { path: '', component: AnalyticsDashboardComponent },
  { path: 'cohorts', component: CohortAnalysisComponent },
  { path: 'search', component: PlayerSearchComponent },
  { path: 'player/:id', component: PlayerDetailComponent }
];

@NgModule({
  declarations: [
    AnalyticsDashboardComponent,
    PlayerCountChartComponent,
    RetentionFunnelComponent,
    CohortAnalysisComponent,
    SessionHeatmapComponent,
    PlayerSearchComponent,
    PlayerDetailComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class PlayerAnalyticsModule {}
