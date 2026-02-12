import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class CacheInterceptor implements HttpInterceptor {
  private cache = new Map<string, { response: HttpResponse<any>; timestamp: number }>();
  private cacheDuration = 30000;

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.method !== 'GET') {
      this.invalidateCache(req.url);
      return next.handle(req);
    }

    const cached = this.cache.get(req.urlWithParams);
    if (cached && (Date.now() - cached.timestamp) < this.cacheDuration) {
      return of(cached.response.clone());
    }

    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          this.cache.set(req.urlWithParams, {
            response: event.clone(),
            timestamp: Date.now()
          });
        }
      })
    );
  }

  private invalidateCache(url: string): void {
    const baseUrl = url.split('?')[0];
    const keysToRemove: string[] = [];
    this.cache.forEach((_, key) => {
      if (key.startsWith(baseUrl)) {
        keysToRemove.push(key);
      }
    });
    keysToRemove.forEach(key => this.cache.delete(key));
  }
}
