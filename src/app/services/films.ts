import filmsData from '../mock-data/films.json';

import { Injectable, computed, signal } from '@angular/core';

import { Film } from '../models/film.model';

@Injectable({
  providedIn: 'root',
})
export class Films {
  // Store the film collection
  films = signal<Film[]>(filmsData as Film[]);

  favoritesList = computed(() => this.films().filter((f) => f.isFavorite));

  searchQuery = signal('');
  filteredFilms = computed(() => this.films().filter((f) =>
    f.title.toLowerCase().includes(this.searchQuery().toLowerCase())));

  getFilmById(id: number): Film | undefined {
    return this.films().find((f) => id === f.id);
  }

  toggleFavorite(id: number): void {
    this.films.update((films) =>
      films.map((f) => id === f.id ? { ...f, isFavorite: !f.isFavorite } : f)
    );
  }
}
