import { Routes } from '@angular/router';

import { Error404 } from './components/error404/error404';
import { FilmDetail } from './components/film-detail/film-detail';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'film/:id', component: FilmDetail },
  { path: '404', component: Error404 },
  { path: '**', redirectTo: '404' },
];
