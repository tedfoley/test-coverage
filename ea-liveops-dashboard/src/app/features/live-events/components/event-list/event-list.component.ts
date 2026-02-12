import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventApiService } from '../../services/event-api.service';
import { ILiveEvent } from '../../models/live-events.models';
import { ITableColumn } from '../../../../shared/components/data-table/data-table.component';

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent implements OnInit {
  events: ILiveEvent[] = [];
  loading = true;
  selectedStatus = '';
  selectedGame = '';

  columns: ITableColumn[] = [
    { key: 'name', label: 'Event Name', sortable: true },
    { key: 'gameTitle', label: 'Game', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'status', label: 'Status', sortable: true, type: 'badge' },
    { key: 'startDate', label: 'Start Date', sortable: true, type: 'date' },
    { key: 'endDate', label: 'End Date', sortable: true, type: 'date' },
    { key: 'currentParticipants', label: 'Participants', sortable: true, type: 'number' }
  ];

  constructor(
    private eventApi: EventApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  onRowClick(event: ILiveEvent): void {
    this.router.navigate(['/events', event.id]);
  }

  onCreateEvent(): void {
    this.router.navigate(['/events/create']);
  }

  onFilterChange(filters: Record<string, string>): void {
    this.selectedStatus = filters['status'] || '';
    this.selectedGame = filters['gameTitle'] || '';
    this.loadEvents();
  }

  private loadEvents(): void {
    this.loading = true;
    this.eventApi.getEvents({
      status: this.selectedStatus || undefined,
      gameTitle: this.selectedGame || undefined
    }).subscribe(events => {
      this.events = events;
      this.loading = false;
    });
  }
}
