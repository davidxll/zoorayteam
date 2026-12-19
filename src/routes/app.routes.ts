import { Routes } from '@angular/router';

import { HomeComponent } from '../app/modules/home/home.component';

export const ROUTES: Routes = [
  {
    path: 'paper-sand',
    title: 'Paper Sand',
    loadComponent: () =>
      import('../app/modules/paper-sand/paper-sand.component').then(
        (m) => m.PaperSandComponent,
      ),
  },
  {
    path: 'fox-hound',
    loadChildren: () =>
      import('./fox-hound.routes').then((m) => m.FOX_HOUND_ROUTES),
  },
  {
    path: 'pandaemonium',
    loadChildren: () =>
      import('./pandaemonium.routes').then((m) => m.PANDAEMONIUM_ROUTES),
  },
  {
    path: '',
    pathMatch: 'full',
    component: HomeComponent,
    title: 'Zoorayteam',
  },
];
