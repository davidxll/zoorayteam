import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: 'paper-sand', title: 'Paper Sand', loadComponent: () => import('./pages/paper-sand/paper-sand.component').then(m => m.PaperSandComponent) },
  { path: 'fox-hound', loadChildren: () => import('./pages/fox-hound/fox-hound.routes').then(m => m.foxHoundRoutes) },
  { path: 'pandaemonium', loadChildren: () => import('./pages/pandaemonium/pandaemonium.routes').then(m => m.pandaemoniumRoutes) },
  { path: '', pathMatch: 'full', component: HomeComponent, title: 'Zoorayteam' }
];
