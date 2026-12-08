import { Routes } from '@angular/router';
import { TacheListe } from './tache-liste';

export const routes: Routes = [
  { path: '', component: TacheListe },
  {
    path: 'taches/:id',
    loadComponent: () => import('./tache-detail').then(m => m.TacheDetail),
  },
  { path: '**', redirectTo: '' },
];
