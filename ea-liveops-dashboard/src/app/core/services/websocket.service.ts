import { Injectable, OnDestroy } from '@angular/core';
import { Subject, Observable, BehaviorSubject, interval } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';

export interface IWebSocketMessage {
  type: string;
  channel: string;
  payload: any;
  timestamp: number;
}

type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'reconnecting';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService implements OnDestroy {
  private messageSubject = new Subject<IWebSocketMessage>();
  private connectionState = new BehaviorSubject<ConnectionState>('disconnected');
  private messageQueue: IWebSocketMessage[] = [];
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private heartbeatInterval: any;
  private destroy$ = new Subject<void>();
  private subscribedChannels = new Set<string>();
  private mockDataInterval: any;

  connectionState$ = this.connectionState.asObservable();
  messages$ = this.messageSubject.asObservable();

  connect(url?: string): void {
    if (this.connectionState.value === 'connected') return;

    this.connectionState.next('connecting');

    // Mock connection - simulate WebSocket behavior
    setTimeout(() => {
      this.connectionState.next('connected');
      this.reconnectAttempts = 0;
      this.startHeartbeat();
      this.flushMessageQueue();
      this.startMockDataStream();
    }, 500);
  }

  disconnect(): void {
    this.connectionState.next('disconnected');
    this.stopHeartbeat();
    this.stopMockDataStream();
    this.subscribedChannels.clear();
  }

  subscribe(channel: string): Observable<IWebSocketMessage> {
    this.subscribedChannels.add(channel);
    return this.messages$.pipe(
      filter(msg => msg.channel === channel)
    );
  }

  unsubscribe(channel: string): void {
    this.subscribedChannels.delete(channel);
  }

  send(message: IWebSocketMessage): void {
    if (this.connectionState.value === 'connected') {
      // Mock send - in real implementation would send via WebSocket
      console.log('[WS] Sending message:', message.type);
    } else {
      this.messageQueue.push(message);
    }
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      this.send({
        type: 'heartbeat',
        channel: 'system',
        payload: { timestamp: Date.now() },
        timestamp: Date.now()
      });
    }, 30000);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }
  }

  private flushMessageQueue(): void {
    while (this.messageQueue.length > 0) {
      const msg = this.messageQueue.shift();
      if (msg) this.send(msg);
    }
  }

  // TODO: refactor this to use a more sophisticated mock data approach
  private startMockDataStream(): void {
    this.mockDataInterval = setInterval(() => {
      if (this.subscribedChannels.has('player-metrics')) {
        this.messageSubject.next({
          type: 'metric_update',
          channel: 'player-metrics',
          payload: {
            ccu: Math.floor(Math.random() * 500000) + 200000,
            dau: Math.floor(Math.random() * 2000000) + 1000000,
            avgSessionLength: Math.floor(Math.random() * 30) + 15
          },
          timestamp: Date.now()
        });
      }

      if (this.subscribedChannels.has('economy')) {
        this.messageSubject.next({
          type: 'economy_update',
          channel: 'economy',
          payload: {
            totalTransactions: Math.floor(Math.random() * 10000),
            avgItemPrice: Math.random() * 1000 + 100,
            currencyInflowRate: Math.random() * 5000000
          },
          timestamp: Date.now()
        });
      }
    }, 5000);
  }

  private stopMockDataStream(): void {
    if (this.mockDataInterval) {
      clearInterval(this.mockDataInterval);
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this.connectionState.next('disconnected');
      return;
    }

    this.connectionState.next('reconnecting');
    this.reconnectAttempts++;
    const backoffDelay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    setTimeout(() => {
      this.connect();
    }, backoffDelay);
  }

  ngOnDestroy(): void {
    this.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
