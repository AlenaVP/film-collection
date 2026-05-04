import { Routes } from '@angular/router';

import { About } from './components/about/about';
import { Error404 } from './components/error404/error404';
import { FilmDetails } from './components/film-details/film-details';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'film/:id', component: FilmDetails },
  { path: 'about', component: About },
  { path: '404', component: Error404 },
  { path: '**', redirectTo: '404' },
];
