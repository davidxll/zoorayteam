import { NgForOf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';

import { RecipeBookService } from '../recipe-book.service';
import { Recipe } from '../recipes/recipe.model';
import { RecipeService } from '../recipes/recipe.service';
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
      <button class="btn-purple" (click)="save()">Save</button>
      <button class="btn-cancel" (click)="getWeeklyMenu()">Cancel</button>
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
        [item]="item"
        [recipes]="recipes"
      ></app-daily-menu>
    </div>
  `,
})
export class WeeklyMenuComponent implements OnInit {
  private readonly weeklyMenuService = inject(WeeklyMenuService);

  private readonly store = inject(RecipeBookService);
  private readonly recipeService = inject(RecipeService);
  protected recipes: Recipe[] = [];
  protected save() {
    this.weeklyMenuService
      .updateWeeklyMenu(this.weeklyMenu)
      .subscribe(() => this.getWeeklyMenu());
  }
  protected weeklyMenu: WeeklyMenuItem[] = [];

  ngOnInit(): void {
    this.getWeeklyMenu();
  }

  protected getWeeklyMenu(): void {
    this.store.editError.set('');
    this.recipeService
      .getRecipes()
      .subscribe((recipes) => (this.recipes = recipes));
    this.weeklyMenuService
      .getWeeklyMenu()
      .subscribe((response) => (this.weeklyMenu = response));
  }

  protected clearWeeklyMenu(): void {
    if (!confirm('Clear all meals for this week?')) {
      return;
    }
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
