import { NgForOf } from '@angular/common';
import { DailyMenuComponent } from './daily-menu/daily-menu.component';
import { Component, OnInit } from '@angular/core';
import { WeeklyMenuItem } from '../../models/weekly-menu.model';
import { WeeklyMenuService } from '../../services/weekly-menu.service';

@Component({
  selector: 'app-weekly-menu',
  standalone: true,
  imports: [NgForOf, DailyMenuComponent],
  template: `
    <div class="toolbar mb-4">
      <span></span>
      <button class="btn-green" (click)="clearWeeklyMenu()">Clear</button>
    </div>
    <div class="grid grid-cols-1 overflow-y-scroll md:grid-cols-2 gap-3 mb-4 scroll-hidden max-h-[calc(100vh-256px)] md:max-h-[calc(100vh-208px)]">
      <app-daily-menu
        *ngFor="let item of weeklyMenu"
        [weekday]="item.day"
        [lunch]="item.lunch?.name"
        [dinner]="item.dinner?.name"
      ></app-daily-menu>
    </div>
  `
})
export class WeeklyMenuComponent implements OnInit {

  weeklyMenu: WeeklyMenuItem[];

  constructor(private weeklyMenuService: WeeklyMenuService) { }

  ngOnInit(): void {
    this.getWeeklyMenu();
  }

  getWeeklyMenu(): void {
    this.weeklyMenuService.getWeeklyMenu().subscribe(
      response => this.weeklyMenu = response
    );
  }

  clearWeeklyMenu(): void {
    this.weeklyMenu.forEach(wmi => {
      wmi.lunch = null;
      wmi.dinner = null;
    });

    this.weeklyMenuService.updateWeeklyMenu(this.weeklyMenu)
      .subscribe(_ => this.getWeeklyMenu());
  }
}
