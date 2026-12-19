import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { MealType, WeeklyMenuItem } from '../../weekly-menu/weekly-menu.model';
import { WeeklyMenuService } from '../../weekly-menu/weekly-menu.service';
import { RecipeService } from '../recipe.service';
import { RecipeDetails, RecipeIngredient } from '../recipe-details.model';
import { IngredientSelectorComponent } from './ingredient-selector/ingredient-selector.component';
import { WeeklyMenuPickerComponent } from './weekly-menu-picker/weekly-menu-picker.component';

@Component({
  selector: 'app-recipe-details',
  standalone: true,
  imports: [
    FormsModule,
    IngredientSelectorComponent,
    WeeklyMenuPickerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (recipe) {
      <div class="flex flex-col">
        <div class="mb-1 pb-3">
          <div class="flex flex-wrap justify-between">
            <input
              class="bg-transparent placeholder:text-gray-300 border-0 text-3xl font-semibold sm:mr-2 py-0 pl-0 border-transparent border-b-2 focus:border-green-500 hover:cursor-pointer focus:cursor-text focus:outline-none box-content w-80 sm:flex-grow max-w-xl focus:ring-0 transition-all ease-in-out"
              type="text"
              aria-label="recipe name"
              placeholder="Enter recipe name..."
              [(ngModel)]="recipe.name"
            />

            <div class="btn-container-desktop self-start">
              <button class="btn-purple" (click)="onUpdateClicked()">
                Update
              </button>
              <button class="btn-red" (click)="onDeleteClicked()">
                Delete
              </button>
              <button class="btn-cancel" (click)="onCancelClicked()">
                Cancel
              </button>
            </div>
          </div>

          <input
            class="bg-transparent placeholder:text-gray-300 border-0 pt-0 pl-0 border-transparent border-b-2 resize-none text-gray-300 w-full hover:cursor-pointer focus:cursor-text focus:border-green-500 focus:outline-none focus:ring-0 max-w-[600px]"
            [(ngModel)]="recipe.description"
            aria-label="Recipe description"
            placeholder="Enter recipe description here..."
          />
        </div>

        <div
          class="flex-grow overflow-y-scroll pb-4 scroll-thin max-h-[calc(100vh-294px)] md:max-h-[calc(100vh-306px)] lg:max-h-[calc(100vh-265px)]"
        >
          <section class="mb-8">
            <app-ingredient-selector
              [ingredientList]="recipe.ingredients"
              (ingredientListChange)="updateRecipeIngredientList($event)"
            >
            </app-ingredient-selector>
          </section>

          <section>
            <app-weekly-menu-picker
              [weeklyMenu]="weeklyMenu"
              [recipeId]="recipe.id"
              (addToLunch)="addToWeeklyMenu($event, 0)"
              (addToDinner)="addToWeeklyMenu($event, 1)"
            ></app-weekly-menu-picker>
          </section>
        </div>
      </div>

      <div class="fixed w-full bg-gray-900 left-0 bottom-0">
        <div class="sm:hidden flex justify-evenly py-5">
          <button class="btn-purple" (click)="onUpdateClicked()">Update</button>
          <button class="btn-red" (click)="onDeleteClicked()">Delete</button>
          <button class="btn-cancel" (click)="onCancelClicked()">Cancel</button>
        </div>
      </div>
    } @else {
      <p role="status">
        {{ loadFailed ? 'Recipe not found.' : 'Loading recipe…' }}
      </p>
      <button class="btn-cancel" (click)="onCancelClicked()">
        Back to recipes
      </button>
    }
  `,
})
export class RecipeDetailsComponent implements OnInit {
  private readonly recipeService = inject(RecipeService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly weeklyMenuService = inject(WeeklyMenuService);
  protected recipe?: RecipeDetails;
  protected weeklyMenu: WeeklyMenuItem[] = [];
  protected loadFailed = false;
  private menuChanged = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      recipe: this.recipeService.getRecipesDetails(id),
      menu: this.weeklyMenuService.getWeeklyMenu(),
    }).subscribe({
      next: ({ recipe, menu }) => {
        this.recipe = recipe;
        this.weeklyMenu = menu;
      },
      error: () => (this.loadFailed = true),
    });
  }

  protected onUpdateClicked(): void {
    if (!this.recipe) {
      return;
    }
    this.recipeService
      .updateRecipe(this.recipe, this.menuChanged ? this.weeklyMenu : undefined)
      .subscribe(() => this.router.navigate(['/pandaemonium']));
  }

  protected onDeleteClicked(): void {
    if (
      !this.recipe ||
      !confirm('Delete this recipe and remove it from the weekly menu?')
    ) {
      return;
    }
    this.recipeService
      .deleteRecipe(this.recipe.id)
      .subscribe(() => this.router.navigate(['/pandaemonium']));
  }

  protected onCancelClicked(): void {
    this.router.navigate(['/pandaemonium']);
  }

  protected addToWeeklyMenu(item: WeeklyMenuItem, mealType: MealType) {
    if (!this.recipe) {
      return;
    }
    this.menuChanged = true;
    switch (mealType) {
      case MealType.Lunch:
        item.lunch = item.lunch ? null : this.recipe;
        break;
      case MealType.Dinner:
        item.dinner = item.dinner ? null : this.recipe;
        break;
    }
  }

  protected updateRecipeIngredientList(
    ingredientList: RecipeIngredient[],
  ): void {
    if (!this.recipe) {
      return;
    }
    this.recipe.ingredients = ingredientList;
  }
}
