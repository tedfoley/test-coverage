import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { ILiveEvent } from '../models/live-events.models';
import { MOCK_EVENTS } from '../../../mocks/mock-events';

@Injectable({
  providedIn: 'root'
})
export class EventApiService {
  private eventsSubject = new BehaviorSubject<ILiveEvent[]>(MOCK_EVENTS);
  events$ = this.eventsSubject.asObservable();

  getEvents(filters?: {
    gameTitle?: string;
    status?: string;
    type?: string;
    search?: string;
  }): Observable<ILiveEvent[]> {
    let filtered = [...this.eventsSubject.value];
    if (filters?.gameTitle) {
      filtered = filtered.filter(e => e.gameTitle === filters.gameTitle);
    }
    if (filters?.status) {
      filtered = filtered.filter(e => e.status === filters.status);
    }
    if (filters?.type) {
      filtered = filtered.filter(e => e.type === filters.type);
    }
    if (filters?.search) {
      const term = filters.search.toLowerCase();
      filtered = filtered.filter(e =>
        e.name.toLowerCase().includes(term) || e.description.toLowerCase().includes(term)
      );
    }
    return of(filtered).pipe(delay(300));
  }

  getEventById(id: string): Observable<ILiveEvent | undefined> {
    const event = this.eventsSubject.value.find(e => e.id === id);
    return of(event).pipe(delay(200));
  }

  createEvent(event: Partial<ILiveEvent>): Observable<ILiveEvent> {
    const newEvent: ILiveEvent = {
      id: 'evt-' + Date.now(),
      name: event.name ?? '',
      description: event.description ?? '',
      type: event.type ?? 'limited-time',
      status: 'draft',
      gameTitle: event.gameTitle ?? '',
      startDate: event.startDate ?? new Date(),
      endDate: event.endDate ?? new Date(),
      timezone: event.timezone ?? 'UTC',
      rewards: event.rewards ?? [],
      eligibilityRules: event.eligibilityRules ?? [],
      createdBy: 'admin@ea.com',
      createdAt: new Date(),
      updatedAt: new Date(),
      priority: event.priority ?? 0,
      currentParticipants: 0,
      tags: event.tags ?? []
    };

    const events = [...this.eventsSubject.value, newEvent];
    this.eventsSubject.next(events);
    return of(newEvent).pipe(delay(400));
  }

  updateEvent(id: string, updates: Partial<ILiveEvent>): Observable<ILiveEvent> {
    const events = this.eventsSubject.value.map(e => {
      if (e.id === id) {
        return { ...e, ...updates, updatedAt: new Date() };
      }
      return e;
    });
    this.eventsSubject.next(events);
    const updated = events.find(e => e.id === id)!;
    return of(updated).pipe(delay(300));
  }

  deleteEvent(id: string): Observable<boolean> {
    const events = this.eventsSubject.value.filter(e => e.id !== id);
    this.eventsSubject.next(events);
    return of(true).pipe(delay(200));
  }
}
