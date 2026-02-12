import { Injectable } from '@angular/core';
import { ILiveEvent, IEventSchedule } from '../models/live-events.models';
import { convertTimezone, addDays, isWithinRange } from '../../../shared/utils/date-utils';

@Injectable({
  providedIn: 'root'
})
export class EventSchedulerService {

  generateRecurringSchedule(schedule: IEventSchedule): Date[] {
    const dates: Date[] = [new Date(schedule.startDate)];
    if (!schedule.recurring || !schedule.recurrencePattern || !schedule.recurrenceEndDate) {
      return dates;
    }

    let current = new Date(schedule.startDate);
    const endDate = new Date(schedule.recurrenceEndDate);

    while (current < endDate) {
      switch (schedule.recurrencePattern) {
        case 'daily':
          current = addDays(current, 1);
          break;
        case 'weekly':
          current = addDays(current, 7);
          break;
        case 'monthly':
          current = new Date(current);
          current.setMonth(current.getMonth() + 1);
          break;
      }
      if (current <= endDate) {
        dates.push(new Date(current));
      }
    }

    return dates;
  }

  getEventsForDateRange(events: ILiveEvent[], start: Date, end: Date): ILiveEvent[] {
    return events.filter(event => {
      const eventStart = new Date(event.startDate);
      const eventEnd = new Date(event.endDate);
      return eventStart < end && eventEnd > start;
    });
  }

  getEventsForMonth(events: ILiveEvent[], year: number, month: number): Map<number, ILiveEvent[]> {
    const calendar = new Map<number, ILiveEvent[]>();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayEvents = events.filter(event => {
        const eventStart = new Date(event.startDate);
        const eventEnd = new Date(event.endDate);
        return isWithinRange(date, eventStart, eventEnd);
      });
      if (dayEvents.length > 0) {
        calendar.set(day, dayEvents);
      }
    }

    return calendar;
  }

  detectConflicts(events: ILiveEvent[]): { event1: ILiveEvent; event2: ILiveEvent; overlapDays: number }[] {
    const conflicts: { event1: ILiveEvent; event2: ILiveEvent; overlapDays: number }[] = [];

    for (let i = 0; i < events.length; i++) {
      for (let j = i + 1; j < events.length; j++) {
        const a = events[i];
        const b = events[j];

        if (a.gameTitle !== b.gameTitle || a.type !== b.type) continue;
        if (a.status === 'cancelled' || b.status === 'cancelled') continue;

        const aStart = new Date(a.startDate).getTime();
        const aEnd = new Date(a.endDate).getTime();
        const bStart = new Date(b.startDate).getTime();
        const bEnd = new Date(b.endDate).getTime();

        if (aStart < bEnd && aEnd > bStart) {
          const overlapStart = Math.max(aStart, bStart);
          const overlapEnd = Math.min(aEnd, bEnd);
          const overlapDays = Math.ceil((overlapEnd - overlapStart) / (1000 * 60 * 60 * 24));
          conflicts.push({ event1: a, event2: b, overlapDays });
        }
      }
    }

    return conflicts;
  }

  convertEventTimezone(event: ILiveEvent, targetTimezone: string): ILiveEvent {
    return {
      ...event,
      startDate: convertTimezone(new Date(event.startDate), event.timezone || 'UTC', targetTimezone),
      endDate: convertTimezone(new Date(event.endDate), event.timezone || 'UTC', targetTimezone),
      timezone: targetTimezone
    };
  }
}
