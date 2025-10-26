import { Routes } from '@angular/router';
import { ModeSelector } from './components/mode-selector/mode-selector';
import { Analysis } from './components/analysis/analysis';
import { Exercise } from './components/exercise/exercise';

export const routes: Routes = [
  { path: '', component: ModeSelector },
  { path: 'exercise', component: Exercise },
  { path: 'analysis', component: Analysis },
];
