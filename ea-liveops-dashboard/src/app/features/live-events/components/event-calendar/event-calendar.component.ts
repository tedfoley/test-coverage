import { Component, OnInit } from '@angular/core';
import { EventApiService } from '../../services/event-api.service';
import { EventSchedulerService } from '../../services/event-scheduler.service';
import { ILiveEvent } from '../../models/live-events.models';

@Component({
  selector: 'app-event-calendar',
  templateUrl: './event-calendar.component.html',
  styleUrls: ['./event-calendar.component.scss']
})
export class EventCalendarComponent implements OnInit {
  currentYear = new Date().getFullYear();
  currentMonth = new Date().getMonth();
  calendarDays: { day: number; events: ILiveEvent[]; isToday: boolean }[] = [];
  events: ILiveEvent[] = [];
  monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  selectedDay: { day: number; events: ILiveEvent[] } | null = null;

  constructor(
    private eventApi: EventApiService,
    private scheduler: EventSchedulerService
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  previousMonth(): void {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.buildCalendar();
  }

  nextMonth(): void {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.buildCalendar();
  }

  selectDay(day: { day: number; events: ILiveEvent[] }): void {
    if (day.day > 0) {
      this.selectedDay = day;
    }
  }

  private loadEvents(): void {
    this.eventApi.getEvents().subscribe(events => {
      this.events = events;
      this.buildCalendar();
    });
  }

  private buildCalendar(): void {
    const eventMap = this.scheduler.getEventsForMonth(this.events, this.currentYear, this.currentMonth);
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const today = new Date();

    this.calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
      this.calendarDays.push({ day: 0, events: [], isToday: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = today.getFullYear() === this.currentYear &&
                      today.getMonth() === this.currentMonth &&
                      today.getDate() === day;
      this.calendarDays.push({
        day,
        events: eventMap.get(day) || [],
        isToday
      });
    }
  }
}
