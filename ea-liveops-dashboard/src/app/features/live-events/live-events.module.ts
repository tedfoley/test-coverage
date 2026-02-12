import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { EventCalendarComponent } from './components/event-calendar/event-calendar.component';
import { EventFormComponent } from './components/event-form/event-form.component';
import { EventListComponent } from './components/event-list/event-list.component';
import { EventDetailComponent } from './components/event-detail/event-detail.component';
import { EventPreviewComponent } from './components/event-preview/event-preview.component';
import { RewardConfigComponent } from './components/reward-config/reward-config.component';

const routes: Routes = [
  { path: '', component: EventListComponent },
  { path: 'calendar', component: EventCalendarComponent },
  { path: 'create', component: EventFormComponent },
  { path: 'edit/:id', component: EventFormComponent },
  { path: ':id', component: EventDetailComponent }
];

@NgModule({
  declarations: [
    EventCalendarComponent,
    EventFormComponent,
    EventListComponent,
    EventDetailComponent,
    EventPreviewComponent,
    RewardConfigComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class LiveEventsModule {}
