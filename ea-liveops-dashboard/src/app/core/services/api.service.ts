import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, retry, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.production ? 'https://api.ea-liveops.com' : '/api';
  private cache = new Map<string, CacheEntry>();
  private defaultCacheTtl = 60000; // 1 minute

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string, params?: Record<string, string>, cacheTtl?: number): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    const cacheKey = this.buildCacheKey(url, params);

    const cached = this.getFromCache<T>(cacheKey);
    if (cached) {
      return of(cached);
    }

    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        httpParams = httpParams.set(key, params[key]);
      });
    }

    return this.http.get<T>(url, { params: httpParams }).pipe(
      retry(2),
      tap(data => {
        if (cacheTtl !== undefined || this.defaultCacheTtl) {
          this.setCache(cacheKey, data, cacheTtl ?? this.defaultCacheTtl);
        }
      }),
      shareReplay(1),
      catchError(this.handleError)
    );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    this.invalidateCacheForEndpoint(endpoint);
    return this.http.post<T>(url, body).pipe(
      catchError(this.handleError)
    );
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    this.invalidateCacheForEndpoint(endpoint);
    return this.http.put<T>(url, body).pipe(
      catchError(this.handleError)
    );
  }

  delete<T>(endpoint: string): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    this.invalidateCacheForEndpoint(endpoint);
    return this.http.delete<T>(url).pipe(
      catchError(this.handleError)
    );
  }

  patch<T>(endpoint: string, body: Partial<any>): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    return this.http.patch<T>(url, body).pipe(
      catchError(this.handleError)
    );
  }

  clearCache(): void {
    this.cache.clear();
  }

  private buildCacheKey(url: string, params?: Record<string, string>): string {
    let key = url;
    if (params) {
      const sortedParams = Object.keys(params).sort().map(k => `${k}=${params[k]}`).join('&');
      key += '?' + sortedParams;
    }
    return key;
  }

  private getFromCache<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }
    return entry.data as T;
  }

  private setCache(key: string, data: any, ttl: number): void {
    this.cache.set(key, { data, timestamp: Date.now(), ttl });
  }

  private invalidateCacheForEndpoint(endpoint: string): void {
    const keysToDelete: string[] = [];
    this.cache.forEach((_, key) => {
      if (key.includes(endpoint)) {
        keysToDelete.push(key);
      }
    });
    keysToDelete.forEach(k => this.cache.delete(k));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client error: ${error.error.message}`;
    } else {
      errorMessage = `Server error: ${error.status} - ${error.message}`;
    }
    console.error('ApiService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
