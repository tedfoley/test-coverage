import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private notificationService: NotificationService,
    private authService: AuthService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.authService.logout();
          this.notificationService.error('Session expired. Please log in again.');
        } else if (error.status === 403) {
          this.notificationService.error('You do not have permission to perform this action.');
        } else if (error.status === 404) {
          this.notificationService.warning('The requested resource was not found.');
        } else if (error.status >= 500) {
          this.notificationService.error('A server error occurred. Please try again later.');
        } else if (error.status === 0) {
          this.notificationService.error('Unable to connect to the server. Check your network connection.');
        }

        return throwError(() => error);
      })
    );
  }
}
