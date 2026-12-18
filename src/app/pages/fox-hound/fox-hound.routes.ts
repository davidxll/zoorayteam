import { Routes } from '@angular/router';
import { FoxHoundComponent } from './fox-hound.component';

export const foxHoundRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  { path: 'books', component: FoxHoundComponent, data: { title: 'Books' } },
  { path: 'patrons', component: FoxHoundComponent, data: { title: 'Patrons' } },
  { path: 'libraries', component: FoxHoundComponent, data: { title: 'Libraries' } }
];
