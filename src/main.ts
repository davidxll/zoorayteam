import { provideHttpClient, withXhr } from '@angular/common/http';
import { enableProdMode, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './routes/app.routes';
import { production } from './app/production';

declare const GITHUB_PAGES: boolean;
const pages = typeof GITHUB_PAGES !== 'undefined' && GITHUB_PAGES;

if (production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(),
    provideHttpClient(withXhr()),
    pages ? provideRouter(routes, withHashLocation()) : provideRouter(routes)
  ]
}).catch(err => console.error(err));
