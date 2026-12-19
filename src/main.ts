import { provideHttpClient, withXhr } from '@angular/common/http';
import { enableProdMode, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';

import { AppComponent } from './app/app.component';
import { PRODUCTION } from './app/production';
import { ROUTES } from './routes/app.routes';

declare const GITHUB_PAGES: boolean;
const PAGES = typeof GITHUB_PAGES !== 'undefined' && GITHUB_PAGES;

if (PRODUCTION) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(),
    provideHttpClient(withXhr()),
    PAGES ? provideRouter(ROUTES, withHashLocation()) : provideRouter(ROUTES),
  ],
}).catch((err) => console.error(err));
