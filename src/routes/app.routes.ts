import { Routes } from '@angular/router';
import { HomeComponent } from '../app/modules/home/home.component';

export const routes: Routes = [
  { path: 'paper-sand', title: 'Paper Sand', loadComponent: () => import('../app/modules/paper-sand/paper-sand.component').then(m => m.PaperSandComponent) },
  { path: 'fox-hound', loadChildren: () => import('./fox-hound.routes').then(m => m.foxHoundRoutes) },
  { path: 'pandaemonium', loadChildren: () => import('./pandaemonium.routes').then(m => m.pandaemoniumRoutes) },
  { path: '', pathMatch: 'full', component: HomeComponent, title: 'Zoorayteam' }
];
