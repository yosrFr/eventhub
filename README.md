# EventHub

Petite application Angular de gestion d'événements (concerts, ateliers, conférences…) et de leurs réservations.
Projet réalisé dans le cadre de la matière **Framework Web Front-End** (2026/2027).

On peut :

- consulter les événements, les rechercher par titre / ville / lieu et les filtrer par catégorie
- créer, modifier et supprimer un événement
- réserver des places (avec contrôle des places restantes) et annuler une réservation
- ajouter des événements en favoris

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

## Technologies

- Angular 22 (composants standalone, Signals, nouvelle syntaxe `@if` / `@for` / `@switch`)
- Angular Material (thème Material 3 généré avec `ng generate @angular/material:theme-color`)
- Tailwind CSS 4 pour la mise en page
- json-server pour l'API REST

## Organisation du code

```
src/
  environments/      adresse de l'API (environment.ts, environment.development.ts)
  tailwind.css       palette de couleurs et polices (@theme)
  styles.scss        thème Angular Material + styles globaux
  app/
    core/
      models/        interfaces et types uniquement (EventItem, Reservation)
      services/      EventService, ReservationService, FavoritesService, NotificationService
      utils/         fonctions pures : seatsLeft, isPast, fillRate, revenue, todayIso, handleHttpError
    shared/
      components/    Header, StatusBadge, NotFound
      directives/    HighlightDirective, SoldOutDirective
      pipes/         TruncatePipe, CountdownPipe, InitialsPipe
      validators/    validateurs personnalisés (Reactive Forms)
    features/
      events/        EventList, EventCard, EventDetail, EventForm, Favorites + category-style.ts
      reservations/  ReservationForm, ReservationList, ReservationItem
```

### Alias d'import

Les alias sont déclarés dans `tsconfig.json` (`compilerOptions.paths`) :

| Alias         | Dossier              |
| ------------- | -------------------- |
| `@core/*`     | `src/app/core/*`     |
| `@shared/*`   | `src/app/shared/*`   |
| `@features/*` | `src/app/features/*` |
| `@env/*`      | `src/environments/*` |

Exemple : `import { EventService } from '@core/services/event.service';` au lieu de `'../../../core/services/event.service'`.
Les imports entre fichiers voisins (dans le même dossier `core/` ou la même feature) restent relatifs.

## Quelques choix

- `EventCard` et les composants de réservation n'injectent pas de service : ils reçoivent leurs données en `input()` et
  préviennent le parent avec `output()`. C'est la page (EventList / EventDetail) qui parle aux services.
- Le nombre de places réservées (`bookedSeats`) est stocké dans l'événement et mis à jour à chaque réservation
  ou annulation. Ça évite de recharger toutes les réservations juste pour afficher la liste.
- En modification, la capacité ne peut pas descendre en dessous des places déjà vendues (validateur `min` ajouté dynamiquement).
- Les fichiers `models/` ne décrivent que la forme des données. Les calculs (places restantes, taux de remplissage,
  recettes…) sont des fonctions pures dans `core/utils/`, réutilisées par la carte, la page détail, la liste et le service.
  Le style d'affichage des catégories (icône, dégradé) est dans `features/events/category-style.ts`, à côté des composants qui l'utilisent.
- Les couleurs sont définies une seule fois dans `tailwind.css`. `@theme static` génère toutes les variables CSS
  (`--color-coral`, `--color-teal`…), ce qui permet de les réutiliser dans le TypeScript et le SCSS (`var(--color-teal)`)
  au lieu de répéter les codes hexadécimaux.
- L'adresse de l'API est dans `src/environments/` (générés avec `ng generate environments`) : `ng serve` utilise
  `environment.development.ts`, `ng build` utilise `environment.ts`.
- Les polices (DM Sans, Fraunces, Material Icons) sont installées avec npm, l'application fonctionne donc sans connexion.
