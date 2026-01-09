import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'staff', pathMatch: 'full' },
  { 
    path: 'staff', 
    loadComponent: () => import('./pages/staff-page/staff-page').then(m => m.StaffPageComponent),
    title: 'HP - Staff'
  },
  {
    path: 'characters',
    loadComponent: () => import('./pages/characters-page/characters-page').then(m => m.CharactersPageComponent),
    title: 'HP - Students'
  }
];
