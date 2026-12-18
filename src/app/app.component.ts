import { NgClass, NgIf } from '@angular/common';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { AlertComponent } from './alert/alert.component';
import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgClass, RouterOutlet, RouterLinkWithHref, RouterLinkActive, AlertComponent],
  template: `
    <div class="grid min-h-screen max-h-screen min-w-full max-w-full grid-rows-[auto,1fr,auto]">
      <header class="bg-purple-800 p-2 text-white">
        <div class="container mx-auto">
          <div class="flex justify-between items-center">

            <button (click)="openMobileNav()" class="block sm:hidden mr-2" aria-label="Open navigation menu">
              <img class="h-6 w-6" src="./assets/icons/burger-menu.svg" alt="Navigation menu icon">
            </button>

            <div class="absolute top-0 p-2 mb-6 w-72 h-screen bg-gray-900 drop-shadow-lg backdrop-filter backdrop-blur-3xl transition-all ease-in duration-200 z-50" [ngClass]="{'-left-72': !showMobileNav, 'left-0': showMobileNav}">
              <div class="flex justify-end mt-2 mb-5 px-3">
                <button (click)="closeMobileNav()" aria-label="Close navigation menu">
                  <img class="h-6 w-6" src="./assets/icons/close.svg" alt="Close icon">
                </button>
              </div>

              <ul class="flex flex-col text-xl space-y-2 items-stretch w-full">
                <li><a (click)="closeMobileNav()" class="rounded-md p-2 flex items-center" routerLink="/library" routerLinkActive="font-semibold bg-purple-600 text-white">
                  <img class="h-6 w-6 mr-3" src="./assets/icons/book.svg" alt="">Library
                </a></li>

                <li *ngIf="authService.isAuthenticated()"><a (click)="closeMobileNav()" class="block rounded-md p-2" routerLink="kitchen" routerLinkActive="font-semibold bg-purple-600 text-white">
                  <div class="flex items-center">
                    <img class="h-6 w-6 mr-3" src="./assets/icons/book.svg" alt="Kitchen icon">
                    Kitchen
                  </div>
                </a></li>
                <li *ngIf="!authService.isAuthenticated()"><a (click)="closeMobileNav()" class="block rounded-md p-2" routerLink="login" routerLinkActive="font-semibold bg-purple-600 text-white">
                  <div class="flex items-center">
                    <img class="h-6 w-6 mr-3" src="./assets/icons/login.svg" alt="Log In icon">
                    Log In
                  </div>
                </a></li>
                <li *ngIf="!authService.isAuthenticated()"><a (click)="closeMobileNav()" class="block rounded-md p-2" routerLink="signup" routerLinkActive="font-semibold bg-purple-600 text-white">
                  <div class="flex items-center">
                    <img class="h-6 w-6 mr-3" src="./assets/icons/add-user.svg" alt="Sign Up icon">
                    Sign Up
                  </div>
                </a></li>
                <li *ngIf="authService.isAuthenticated()"><button (click)="logout()" class="block rounded-md p-2">
                  <div class="flex items-center">
                    <img class="h-6 w-6 mr-3" src="./assets/icons/logout.svg" alt="Log out icon">
                    Log out
                  </div>
                </button></li>
              </ul>
            </div>

            <div class="flex items-center mr-10">
              <img class="w-9 mr-3" src="./assets/img/logo.png" alt="Panda Logo"/>
              <a class="text-xl font-semibold" routerLink="/">Zoorayteam</a>
            </div>

            <div class="block sm:hidden"></div>

            <nav class="hidden sm:block">
              <ul class="flex space-x-3">
                <li><a class="px-2" routerLink="/library" routerLinkActive="font-semibold pb-1">Library</a></li>

                <li *ngIf="!authService.isAuthenticated()"><a class="px-2" routerLink="login" routerLinkActive="font-semibold pb-1" [routerLinkActiveOptions]="{ exact: true }">Log In</a></li>
                <li *ngIf="!authService.isAuthenticated()"><a class="px-2 btn-purple" routerLink="signup" routerLinkActive="font-semibold" [routerLinkActiveOptions]="{ exact: true }">Sign Up</a></li>
                <li *ngIf="authService.isAuthenticated()"><a class="px-2" routerLink="kitchen" routerLinkActive="font-semibold pb-1">Kitchen</a></li>
                <li *ngIf="authService.isAuthenticated()"><button class="px-2" (click)="logout()">Logout</button></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <div class="pt-4 px-2 text-white md:pt-8 overflow-y-scroll scroll-thin">
        <router-outlet></router-outlet>
      </div>

      <footer class="hidden sm:block bg-gray-900 bg-opacity-60 backdrop-filter backdrop-blur-lg text-sm text-white py-4">
        <p class="text-center">Made with Bamboo and Love</p>
      </footer>
    </div>

    <div class="absolute bottom-12 w-full">
      <app-alert></app-alert>
    </div>
  `
})
export class AppComponent {
  showMobileNav: boolean = false;

  constructor(
    public authService: AuthService,
  ) { }

  openMobileNav(): void {
    this.showMobileNav = true;
  }

  closeMobileNav(): void {
    this.showMobileNav = false;
  }

  logout() {
    this.authService.logout()
      .subscribe(() => {
        this.showMobileNav = false;
      });
  }
}
