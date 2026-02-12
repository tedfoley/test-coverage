import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventApiService } from '../../services/event-api.service';
import { EventValidationService } from '../../services/event-validation.service';
import { ILiveEvent } from '../../models/live-events.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {
  event: ILiveEvent | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventApi: EventApiService,
    private validationService: EventValidationService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.eventApi.getEventById(id).subscribe(event => {
      this.event = event ?? null;
      this.loading = false;
    });
  }

  goBack(): void {
    this.router.navigate(['/events']);
  }

  editEvent(): void {
    if (this.event) {
      this.router.navigate(['/events/edit', this.event.id]);
    }
  }

  changeStatus(newStatus: string): void {
    if (!this.event) return;
    if (this.validationService.canTransitionStatus(this.event.status, newStatus)) {
      this.eventApi.updateEvent(this.event.id, { status: newStatus as any }).subscribe(updated => {
        this.event = updated;
        this.notificationService.success(`Event status changed to ${newStatus}`);
      });
    } else {
      this.notificationService.error(`Cannot transition from ${this.event.status} to ${newStatus}`);
    }
  }
}
