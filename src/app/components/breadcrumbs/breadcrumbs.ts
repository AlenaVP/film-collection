import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { BreadcrumbItem } from '../../models/breadcrumb-item';
import { Films } from '../../services/films';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.scss',
})
export class Breadcrumbs {
  private router = inject(Router);
  private filmService = inject(Films);

  private navigationEnd = toSignal(this.router.events);

  currentUrl = computed(() => {
    const event = this.navigationEnd();
    return event instanceof NavigationEnd ? event.urlAfterRedirects : '/';
  });

  breadcrumbs = computed(() => {
    let breadcrumbItems: BreadcrumbItem[] = [];
    const url: string = this.currentUrl();
    if (url === '/') {
      breadcrumbItems = [{ label: 'Home' }];
    } else if (url === '/about') {
      breadcrumbItems = [{ label: 'About' }];
    } else if (url.startsWith('/film/')) {
      const id = Number(this.currentUrl().split('/').pop());
      const filmTitle = this.filmService.getFilmById(id)?.title;

      breadcrumbItems = [{ label: 'Home', link: '/' }, { label: filmTitle || 'Unknown Film Title' }];
    } else {
      breadcrumbItems = [{ label: 'Home', link: '/' }, { label: '404 Not Found' }];
    }

    return breadcrumbItems;
  });
}
