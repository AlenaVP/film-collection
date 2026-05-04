import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Films } from '../../services/films';

@Component({
  selector: 'app-film-card',
  imports: [RouterLink],
  templateUrl: './film-card.html',
  styleUrl: './film-card.scss',
})
export class FilmCard {
  filmService = inject(Films);

  filmId = input<number>();

  toggleFavorite= output<number>();

  film = computed(() => {
    const id = this.filmId();
    return id ? this.filmService.getFilmById(id) ?? null : null;
  });

  onToggleFavorite(id: number) {
    this.toggleFavorite.emit(id);
  }
}
