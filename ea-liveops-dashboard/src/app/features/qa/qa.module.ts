import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { QaDashboardComponent } from './components/qa-dashboard/qa-dashboard.component';
import { TestRunListComponent } from './components/test-run-list/test-run-list.component';
import { TestResultDetailComponent } from './components/test-result-detail/test-result-detail.component';
import { CoverageReportComponent } from './components/coverage-report/coverage-report.component';
import { FlakyTestTrackerComponent } from './components/flaky-test-tracker/flaky-test-tracker.component';
import { BugLinkComponent } from './components/bug-link/bug-link.component';

const routes: Routes = [
  { path: '', component: QaDashboardComponent },
  { path: 'runs/:id', component: TestResultDetailComponent },
  { path: 'coverage', component: CoverageReportComponent },
  { path: 'flaky', component: FlakyTestTrackerComponent }
];

@NgModule({
  declarations: [
    QaDashboardComponent,
    TestRunListComponent,
    TestResultDetailComponent,
    CoverageReportComponent,
    FlakyTestTrackerComponent,
    BugLinkComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class QaModule {}
