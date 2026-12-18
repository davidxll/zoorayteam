import { NgForOf, NgIf } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';
import { AddRecipeToolbarComponent } from './add-recipe-toolbar/add-recipe-toolbar.component';
import { SearchRecipeToolbarComponent } from './search-recipe-toolbar/search-recipe-toolbar.component';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Recipe } from '../../models/recipe.model';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [NgIf, NgForOf, RouterLinkWithHref, AddRecipeToolbarComponent, SearchRecipeToolbarComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section *ngIf="addRecipeModeEnabled; then addRecipeToolbar else searchRecipeToolbar"></section>

    <ul class="grid grid-cols-1 flex-grow overflow-y-scroll md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 scroll-thin max-h-[calc(100vh-190px)] md:max-h-[calc(100vh-262px)] lg:max-h-[calc(100vh-194px)]">
      <li *ngFor="let recipe of recipes">
        <a [routerLink]="[recipe.id, 'edit']"
           class="block h-full p-4 bg-gray-700 hover:bg-gray-500 active:bg-gray-600 rounded-md transition-all hover:ease-in hover:cursor-pointer select-none">
          {{ recipe.name }}
        </a>
      </li>
    </ul>

    <ng-template #addRecipeToolbar>
      <app-add-recipe-toolbar
        (add)="addRecipe($event)"
        (cancel)="disableAddRecipeMode()"
      ></app-add-recipe-toolbar>
    </ng-template>

    <ng-template #searchRecipeToolbar>
      <app-search-recipe-toolbar
        (search)="searchForRecipes($event)"
        (addClick)="enableAddRecipeMode()"
      ></app-search-recipe-toolbar>
    </ng-template>
  `
})
export class RecipesComponent implements OnInit {

  recipes: Recipe[] = [];
  addRecipeModeEnabled: boolean = false;

  constructor(private recipeService: RecipeService) { }

  ngOnInit(): void {
    this.getRecipes();
  }

  getRecipes(): void {
    this.recipeService.getRecipes()
      .subscribe(recipes => this.recipes = recipes);
  }

  enableAddRecipeMode(): void {
    this.addRecipeModeEnabled = true;
  }

  disableAddRecipeMode(): void {
    this.addRecipeModeEnabled = false;
    this.getRecipes();
  }

  searchForRecipes(searchText: string) {
    if (searchText.trim() === "") {
      this.getRecipes();
      return;
    }

    this.recipeService.searchRecipes(searchText)
      .subscribe(recipes => this.recipes = recipes);
  }

  addRecipe(recipeName: string) {
    this.recipeService.addRecipe(recipeName)
      .subscribe(() => this.disableAddRecipeMode());
  }
}
