# EventHub

Petite application Angular de gestion d'événements (concerts, ateliers, conférences…) et de leurs réservations.
Projet réalisé dans le cadre de la matière **Framework Web Front-End** (2026/2027).

On peut :

- consulter les événements, les rechercher par titre / ville / lieu et les filtrer par catégorie ;
- créer, modifier et supprimer un événement ;
- réserver des places (avec contrôle des places restantes) et annuler une réservation ;
- ajouter des événements en favoris.

## Lancer le projet

Il faut deux terminaux : un pour l'API (json-server) et un pour Angular.

```bash
npm install

# terminal 1 : API sur http://localhost:3000
npm run api

# terminal 2 : application sur http://localhost:4200
npm start
```

Les données sont dans `db.json`. json-server modifie directement ce fichier : pour revenir aux données de départ, il suffit de restaurer `db.json` (git checkout db.json).

### Si la page reste blanche ou charge à l'infini

1. Vérifier la version de Node : `node -v` doit afficher **22.22.3 ou plus** (ou 24.15+). Angular 22 ne marche pas avec une version plus ancienne.
2. Regarder le terminal de `npm start` : attendre la ligne `Local: http://localhost:4200/` avant d'ouvrir le navigateur. Le tout premier lancement est plus long (Angular prépare son cache).
3. Si un autre projet Angular tourne déjà sur le port 4200, l'arrêter (Ctrl+C) ou lancer celui-ci sur un autre port : `npm start -- --port 4300`.
4. En cas de doute, supprimer le cache puis relancer : supprimer le dossier `.angular`, puis `npm start`.
5. Ouvrir la console du navigateur (F12) : un message en rouge indique en général le problème.

## Technologies

- Angular 22 (composants standalone, Signals, nouvelle syntaxe `@if` / `@for` / `@switch`)
- Angular Material (thème Material 3 généré avec `ng generate @angular/material:theme-color`)
- Tailwind CSS 4 pour la mise en page
- json-server pour l'API REST

## Organisation du code

```
src/app/
  core/
    models/          interfaces EventItem et Reservation
    services/        EventService, ReservationService, FavoritesService, NotificationService
  shared/
    components/      Header, StatusBadge, NotFound
    directives/      HighlightDirective, SoldOutDirective
    pipes/           TruncatePipe, CountdownPipe, InitialsPipe
    validators/      validateurs personnalisés (Reactive Forms)
  features/
    events/          EventList, EventCard, EventDetail, EventForm, Favorites
    reservations/    ReservationForm, ReservationList, ReservationItem
```

## Quelques choix

- `EventCard` et les composants de réservation n'injectent pas de service : ils reçoivent leurs données en `input()` et
  préviennent le parent avec `output()`. C'est la page (EventList / EventDetail) qui parle aux services.
- Le nombre de places réservées (`bookedSeats`) est stocké dans l'événement et mis à jour à chaque réservation
  ou annulation. Ça évite de recharger toutes les réservations juste pour afficher la liste.
- En modification, la capacité ne peut pas descendre en dessous des places déjà vendues (validateur `min` ajouté dynamiquement).
- Les polices (DM Sans, Fraunces, Material Icons) sont installées avec npm, l'application fonctionne donc sans connexion.
