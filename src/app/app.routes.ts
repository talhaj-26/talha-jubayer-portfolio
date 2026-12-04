import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Talha Jubayer — Software Developer | Full-Stack Development',
  },
  {
    path: 'work/:slug',
    loadComponent: () => import('./features/case-study/case-study').then((m) => m.CaseStudy),
  },
  { path: '**', redirectTo: '' },
];
