import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Films } from '../../services/films';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  filmService = inject(Films);
  count = computed(() => this.filmService.favoritesList().length);

  title = 'Film Collection';
}
