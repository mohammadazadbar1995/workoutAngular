import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ModeSelector } from './components/mode-selector/mode-selector';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('WorkoutProject');
}
