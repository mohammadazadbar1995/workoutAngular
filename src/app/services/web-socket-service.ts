import { Injectable, OnDestroy } from '@angular/core';
import { interval, Observable, Subject, Subscription, takeUntil } from 'rxjs';

export interface ServerMessage {
  type: 'position' | 'feedback';
  payload: any;
}

@Injectable({
  providedIn: 'root',
})
export class WebSocketService implements OnDestroy {
  private messages$ = new Subject<ServerMessage>();
  private mockSub?: Subscription;

  constructor() {
    console.log('[WebSocketService] mock started');
    this.mockSub = interval(3000).subscribe(() => {
      const random = Math.random();
      if (random < 0.6) {
        const msg: ServerMessage = {
          type: 'position',
          payload: {
            x: 100 + Math.random() * 200,
            y: 150 + Math.random() * 150,
            label: 'knee',
          },
        };
        console.log('[Mock position]', msg);
        this.messages$.next(msg);
      } else {
        const msg: ServerMessage = {
          type: 'feedback',
          payload: {
            code: 'CBEL',
            message: 'کمی آرنج‌ها را نزدیک‌تر به بدن نگه دارید',
          },
        };
        console.log('[Mock feedback]', msg);
        this.messages$.next(msg);
      }
    });
  }

  listen(): Observable<ServerMessage> {
    return this.messages$.asObservable();
  }

  send(msg: ServerMessage) {
    this.messages$.next(msg);
  }

  ngOnDestroy(): void {
    this.mockSub?.unsubscribe();
  }
}
