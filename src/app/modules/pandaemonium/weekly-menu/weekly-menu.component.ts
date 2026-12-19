import { NgForOf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';

import { DailyMenuComponent } from './daily-menu/daily-menu.component';
import { WeeklyMenuItem } from './weekly-menu.model';
import { WeeklyMenuService } from './weekly-menu.service';

@Component({
  selector: 'app-weekly-menu',
  standalone: true,
  imports: [NgForOf, DailyMenuComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="toolbar mb-4">
      <span></span>
      <button
        class="btn-green"
        [disabled]="!weeklyMenu.length"
        (click)="clearWeeklyMenu()"
      >
        Clear
      </button>
    </div>
    <div
      class="grid grid-cols-1 overflow-y-scroll md:grid-cols-2 gap-3 mb-4 scroll-thin max-h-[calc(100vh-256px)] md:max-h-[calc(100vh-208px)]"
    >
      <app-daily-menu
        *ngFor="let item of weeklyMenu"
        [weekday]="item.day"
        [lunch]="item.lunch?.name"
        [dinner]="item.dinner?.name"
      ></app-daily-menu>
    </div>
  `,
})
export class WeeklyMenuComponent implements OnInit {
  private readonly weeklyMenuService = inject(WeeklyMenuService);

  protected weeklyMenu: WeeklyMenuItem[] = [];

  ngOnInit(): void {
    this.getWeeklyMenu();
  }

  private getWeeklyMenu(): void {
    this.weeklyMenuService
      .getWeeklyMenu()
      .subscribe((response) => (this.weeklyMenu = response));
  }

  protected clearWeeklyMenu(): void {
    const cleared = this.weeklyMenu.map((item) => ({
      ...item,
      lunch: null,
      dinner: null,
    }));
    this.weeklyMenuService
      .updateWeeklyMenu(cleared)
      .subscribe(() => this.getWeeklyMenu());
  }
}
