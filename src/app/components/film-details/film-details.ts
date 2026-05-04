import { Component, inject, input, computed, output } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { DurationPipe } from '../../pipes/duration-pipe';
import { Films } from '../../services/films';

@Component({
  selector: 'app-film-details',
  imports: [DurationPipe],
  templateUrl: './film-details.html',
  styleUrl: './film-details.scss',
  host: { '[class.details]': 'isDetails()' },
})
export class FilmDetails {
  private location: Location = inject(Location);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private filmService = inject(Films);

  isDetails = input<boolean>(true);
  filmId = input<number>();

  toggleFavorite= output<number>();

  film = computed(() => {
    const id = this.filmId() ?? Number(this.route.snapshot.params['id']);
    return this.filmService.getFilmById(id) ?? null;
  });

  onBack() {
    this.location.back();
  }

  onToggleFavorite(id: number, event?: MouseEvent) {
    event?.stopPropagation();
    if (this.isDetails()) {
      this.filmService.toggleFavorite(id);
    } else {
      this.toggleFavorite.emit(id);
    }
  }
}
