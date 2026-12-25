import { Routes } from '@angular/router';
import { Sensors } from './sensors/sensors';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sensors' },
  { path: 'sensors', component: Sensors, title: 'Датчики — Акустична варта' },
  { path: '**', redirectTo: 'sensors' }
];
