import { Routes } from '@angular/router';
import { LibraryComponent } from './library.component';

export const libraryRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  { path: 'books', component: LibraryComponent, data: { title: 'Books' } },
  { path: 'patrons', component: LibraryComponent, data: { title: 'Patrons' } },
  { path: 'libraries', component: LibraryComponent, data: { title: 'Libraries' } }
];
