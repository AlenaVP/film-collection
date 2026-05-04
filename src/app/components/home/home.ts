import { Component, inject } from '@angular/core';

import { Autofocus } from '../../directives/autofocus';
import { FilmCard } from '../film-card/film-card';
import { Films } from '../../services/films';

@Component({
  selector: 'app-home',
  imports: [Autofocus, FilmCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  filmService = inject(Films);

  films = this.filmService.filteredFilms;

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.filmService.searchQuery.set(value);
  }

  onToggleFavorite(id: number) {
    this.filmService.toggleFavorite(id);
  }
}
