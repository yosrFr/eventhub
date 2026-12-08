import { Routes } from '@angular/router';

// Chaque page est chargée à la demande (lazy loading) avec loadComponent :
// le premier chargement de l'application est plus léger.
export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  {
    path: 'events',
    title: 'Événements · EventHub',
    loadComponent: () => import('./features/events/event-list/event-list').then((m) => m.EventList),
  },
  // 'new' doit être déclaré avant ':id', sinon "new" serait pris pour un id
  {
    path: 'events/new',
    title: 'Nouvel événement · EventHub',
    loadComponent: () => import('./features/events/event-form/event-form').then((m) => m.EventForm),
  },
  {
    path: 'events/:id',
    title: 'Détail · EventHub',
    loadComponent: () =>
      import('./features/events/event-detail/event-detail').then((m) => m.EventDetail),
  },
  {
    path: 'events/:id/edit',
    title: 'Modifier · EventHub',
    loadComponent: () => import('./features/events/event-form/event-form').then((m) => m.EventForm),
  },
  {
    path: 'favorites',
    title: 'Mes favoris · EventHub',
    loadComponent: () => import('./features/events/favorites/favorites').then((m) => m.Favorites),
  },
  {
    path: '**',
    title: 'Page introuvable · EventHub',
    loadComponent: () => import('./shared/components/not-found/not-found').then((m) => m.NotFound),
  },
];
