import { Component, inject, input, computed } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { DurationPipe } from '../../pipes/duration-pipe';
import { Films } from '../../services/films';

@Component({
  selector: 'app-film-details',
  imports: [DurationPipe],
  templateUrl: './film-details.html',
  styleUrl: './film-details.scss',
})
export class FilmDetails {
  private location: Location = inject(Location);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private filmService = inject(Films);

  isDetails = input<boolean>(true);
  filmId = input<number>();

  film = computed(() => {
    const id = Number(this.route.snapshot.params['id']);
    return this.filmService.getFilmById(id) ?? null;
  });

  onBack() {
    this.location.back();
  }

  onToggleFavorite(id: number) {
    this.filmService.toggleFavorite(id);
  }
}
