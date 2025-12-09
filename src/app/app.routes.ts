import { Routes } from '@angular/router';

export const routes: Routes = [

  // RICK AND MORTY LIST
  {
    path: 'rick-and-morty',
    loadComponent: () =>
      import('./components/rick-and-morty-list/rick-and-morty-list.component')
        .then(m => m.RickAndMortyListComponent)
  },

  // RICK AND MORTY DETAIL
  {
    path: 'rick-and-morty/:id',
    loadComponent: () =>
      import('./components/rick-and-morty-detail/rick-and-morty-detail.component')
        .then(m => m.RickAndMortyDetailComponent)
  },

  // SIMPSONS LIST
  {
    path: 'simpsons',
    loadComponent: () =>
      import('./components/simpsons-list/simpsons-list.component')
        .then(m => m.SimpsonsListComponent)
  },

  // SIMPSONS DETAIL
  {
    path: 'simpsons/:id',
    loadComponent: () =>
      import('./components/simpsons-detail/simpsons-detail.component')
        .then(m => m.SimpsonsDetailComponent)
  },

  // DRAGON BALL LIST
  {
    path: 'dragonball',
    loadComponent: () =>
      import('./components/dragon-ball-list/dragon-ball-list.component')
        .then(m => m.DragonballListComponent)
  },

  // DRAGON BALL DETAIL (si no existe está ok)
  {
  path: 'dragonball/:id',
  loadComponent: () =>
    import('./components/dragon-ball-detail/dragon-ball-detail.component')
      .then(m => m.DragonballDetailComponent)
}
,
  // DEFAULT
  {
    path: '',
    redirectTo: 'rick-and-morty',
    pathMatch: 'full'
  },

];

