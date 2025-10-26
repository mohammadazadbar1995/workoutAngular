import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mode-selector',
  standalone: true,
  templateUrl: './mode-selector.html',
  styleUrls: ['./mode-selector.css'],
})
export class ModeSelector implements OnInit {
  dayName: string = '';
  englishDate: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.setTodayDate();
  }

  setTodayDate() {
    const now = new Date();

    // Day name (e.g. Thursday)
    this.dayName = now.toLocaleDateString('en-US', { weekday: 'long' });

    // Date format: 9 Oct 2025
    const day = now.getDate();
    const month = now.toLocaleDateString('en-US', { month: 'short' }); // Oct
    const year = now.getFullYear();

    this.englishDate = `${day} ${month} ${year}`;
  }

  goToAnalysis(code: string) {
    this.router.navigate(['/exercise'], { queryParams: { code } });
  }
}
