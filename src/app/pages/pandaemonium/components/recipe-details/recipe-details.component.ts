import { FormsModule } from '@angular/forms';
import { IngredientSelectorComponent } from './ingredient-selector/ingredient-selector.component';
import { WeeklyMenuPickerComponent } from './weekly-menu-picker/weekly-menu-picker.component';
import { Component, OnInit } from '@angular/core';
import { RecipeDetails, RecipeIngredient } from '../../models/recipe-details.model';
import { RecipeService } from '../../services/recipe.service';
import { ActivatedRoute, Router } from '@angular/router';
import { WeeklyMenuService } from '../../services/weekly-menu.service';
import { MealType, WeeklyMenuItem } from '../../models/weekly-menu.model';

@Component({
  selector: 'app-recipe-details',
  standalone: true,
  imports: [FormsModule, IngredientSelectorComponent, WeeklyMenuPickerComponent],
  template: `
    <div class="flex flex-col">
      <div class="mb-1 pb-3">
        <div class="flex flex-wrap justify-between">
          <input
            class="bg-transparent placeholder:text-gray-300 border-0 text-3xl font-semibold sm:mr-2 py-0 pl-0 border-transparent border-b-2 focus:border-green-500 hover:cursor-pointer focus:cursor-text focus:outline-none box-content w-80 sm:flex-grow max-w-xl focus:ring-0 transition-all ease-in-out"
            type="text"
            aria-label="recipe name" placeholder="Enter recipe name..."
            [(ngModel)]="recipe.name">

          <div class="btn-container-desktop self-start">
            <button class="btn-purple" (click)="onUpdateClicked()">Update</button>
            <button class="btn-red" (click)="onDeleteClicked()">Delete</button>
            <button class="btn-cancel" (click)="onCancelClicked()">Cancel</button>
          </div>
        </div>

        <input class="bg-transparent placeholder:text-gray-300 border-0 pt-0 pl-0 border-transparent border-b-2 resize-none text-gray-300 w-full hover:cursor-pointer focus:cursor-text focus:border-green-500 focus:outline-none focus:ring-0 max-w-[600px]" aria-label="Recipe description" placeholder="Enter recipe description here..." />
      </div>

      <div class="flex-grow overflow-y-scroll pb-4 scroll-thin max-h-[calc(100vh-294px)] md:max-h-[calc(100vh-306px)] lg:max-h-[calc(100vh-265px)]">
        <section class="mb-8">
          <app-ingredient-selector
            [ingredientList]="recipe ? recipe.ingredients : []"
            (onIngredientListChange)="updateRecipeIngredientList($event)"
          >
          </app-ingredient-selector>
        </section>

        <section>
          <app-weekly-menu-picker
            [weeklyMenu]="weeklyMenu"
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
  `
})
export class RecipeDetailsComponent implements OnInit {
  recipe: RecipeDetails;
  weeklyMenu: WeeklyMenuItem[];

  constructor(
    private recipeService: RecipeService,
    private route: ActivatedRoute,
    private router: Router,
    private weeklyMenuService: WeeklyMenuService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.recipeService.getRecipesDetails(id)
      .subscribe(recipe => {
        this.recipe = recipe;
      });

    this.weeklyMenuService.getWeeklyMenu()
      .subscribe(menu => this.weeklyMenu = menu);
  }

  onUpdateClicked(): void {
    this.recipeService.updateRecipe(this.recipe)
      .subscribe(() => {
        this.weeklyMenuService.updateWeeklyMenu(this.weeklyMenu)
          .subscribe(() => this.router.navigate(['/pandaemonium']));
      });
  }

  onDeleteClicked(): void {
    this.recipeService.deleteRecipe(this.recipe.id)
      .subscribe(() => this.router.navigate(['/pandaemonium']));
  }

  onCancelClicked(): void {
    this.router.navigate(['/pandaemonium']);
  }

  addToWeeklyMenu(item: WeeklyMenuItem, mealType: MealType) {
    switch (mealType) {
      case MealType.Lunch:
        item.lunch = this.recipe;
        break;
      case MealType.Dinner:
        item.dinner = this.recipe;
        break;
    }
  }

  updateRecipeIngredientList(ingredientList: RecipeIngredient[]): void {
    this.recipe.ingredients = ingredientList;
  }
}
