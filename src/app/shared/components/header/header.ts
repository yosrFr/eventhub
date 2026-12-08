import { Component, inject } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { FavoritesService } from '../../../core/services/favorites.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatBadgeModule],
  templateUrl: './header.html',
})
export class Header {
  // Même instance que dans EventList et EventDetail : le compteur se met à jour tout seul
  protected readonly favorites = inject(FavoritesService);
}
