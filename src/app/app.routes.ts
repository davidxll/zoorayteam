import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: 'library', loadChildren: () => import('./pages/library/library.routes').then(m => m.libraryRoutes) },
  { path: 'kitchen', loadChildren: () => import('./pages/kitchen/kitchen.routes').then(m => m.kitchenRoutes) },
  { path: '', pathMatch: 'full', component: HomeComponent, title: 'Zoorayteam' }
];
