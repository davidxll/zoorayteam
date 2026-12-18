import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: 'paper-sand', title: 'Paper Sand', loadComponent: () => import('./pages/paper-sand/paper-sand.component').then(m => m.PaperSandComponent) },
  { path: 'library', loadChildren: () => import('./pages/library/library.routes').then(m => m.libraryRoutes) },
  { path: 'kitchen', loadChildren: () => import('./pages/kitchen/kitchen.routes').then(m => m.kitchenRoutes) },
  { path: '', pathMatch: 'full', component: HomeComponent, title: 'Zoorayteam' }
];
