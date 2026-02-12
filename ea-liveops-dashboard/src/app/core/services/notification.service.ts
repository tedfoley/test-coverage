import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { INotification, NotificationSeverity } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications: INotification[] = [];
  private notificationsSubject = new BehaviorSubject<INotification[]>([]);
  private idCounter = 0;

  notifications$: Observable<INotification[]> = this.notificationsSubject.asObservable();

  show(message: string, severity: NotificationSeverity = 'info', options?: Partial<INotification>): string {
    const id = `notification-${++this.idCounter}`;
    const notification: INotification = {
      id,
      message,
      severity,
      timestamp: new Date(),
      autoDismiss: severity !== 'error',
      dismissAfterMs: options?.dismissAfterMs ?? 5000,
      actionLabel: options?.actionLabel,
      actionCallback: options?.actionCallback
    };

    this.notifications = [...this.notifications, notification];
    this.notificationsSubject.next(this.notifications);

    if (notification.autoDismiss) {
      setTimeout(() => this.dismiss(id), notification.dismissAfterMs);
    }

    return id;
  }

  success(message: string, options?: Partial<INotification>): string {
    return this.show(message, 'success', options);
  }

  error(message: string, options?: Partial<INotification>): string {
    return this.show(message, 'error', { ...options, autoDismiss: false });
  }

  warning(message: string, options?: Partial<INotification>): string {
    return this.show(message, 'warning', options);
  }

  info(message: string, options?: Partial<INotification>): string {
    return this.show(message, 'info', options);
  }

  dismiss(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notificationsSubject.next(this.notifications);
  }

  dismissAll(): void {
    this.notifications = [];
    this.notificationsSubject.next(this.notifications);
  }
}
