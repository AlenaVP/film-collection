import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Autofocus } from '../../directives/autofocus';
import { Films } from '../../services/films';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Autofocus],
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
}
