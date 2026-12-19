import { Routes } from '@angular/router';

import { FoxHoundComponent } from '../app/modules/fox-hound/fox-hound.component';

export const FOX_HOUND_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  {
    path: 'books',
    component: FoxHoundComponent,
    title: 'Books | Fox Hound',
    data: { title: 'Books' },
  },
  {
    path: 'patrons',
    component: FoxHoundComponent,
    title: 'Patrons | Fox Hound',
    data: { title: 'Patrons' },
  },
  {
    path: 'libraries',
    component: FoxHoundComponent,
    title: 'Libraries | Fox Hound',
    data: { title: 'Libraries' },
  },
];
