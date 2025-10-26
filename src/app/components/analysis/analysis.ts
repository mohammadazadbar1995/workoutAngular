import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-analysis',
  imports: [],
  standalone: true,
  templateUrl: './analysis.html',
  styleUrl: './analysis.css',
})
export class Analysis {
  imageUrl: string = '';
  errorText: string = '';
  correctText: string = '';

  defaultImage = 'assets/images/workout-img.svg';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadAnalysisData();
  }

  loadAnalysisData() {
    this.imageUrl = '';
    this.errorText = 'دست چپ را بیشتر باز کنید.\nزانوی راست را کمتر خم کنید.';
    this.correctText = 'دستگیره‌ها را از بالا بگیرید و با حرکت یکنواخت به پایین بکشید.';
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = this.defaultImage;
  }

  goToModeSelector() {
    this.router.navigate(['/']);
  }
}
