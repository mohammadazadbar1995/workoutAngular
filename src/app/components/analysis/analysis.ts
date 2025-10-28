import { Component, OnDestroy, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackMessages } from '../../enums/enums/exersice.enum';
import { NgFor } from '@angular/common';
import { Subscription } from 'rxjs';
import { ServerMessage, WebSocketService } from '../../services/web-socket-service';

@Component({
  selector: 'app-analysis',
  imports: [NgFor],
  standalone: true,
  templateUrl: './analysis.html',
  styleUrl: './analysis.css',
})
export class Analysis implements OnInit, OnDestroy {
  imageUrl: string = '';
  errorText: string = '';
  correctText: string = '';

  defaultImage = 'assets/images/workout-img.svg';

  bodyPoints: { x: number; y: number; label: string }[] = [];

  private sub?: Subscription;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private wsService: WebSocketService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const feedbackCode = params['code'];
      this.errorText = FeedbackMessages[feedbackCode] || `Code: ${feedbackCode}`;
    });

    this.sub = this.wsService.listen().subscribe((msg: ServerMessage) => {
      if (msg.type === 'feedback') {
        const { code, message } = msg.payload;
        this.errorText = FeedbackMessages[code] || message || `Code: ${code}`;
      } else if (msg.type === 'position') {
        this.bodyPoints = [msg.payload];
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.defaultImage;
  }

  goToModeSelector() {
    this.router.navigate(['/']);
  }
}
