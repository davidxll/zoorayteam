import { NgForOf, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { RouterLinkWithHref } from '@angular/router';

import { RecipeBookService } from '../recipe-book.service';
import { AddRecipeToolbarComponent } from './add-recipe-toolbar/add-recipe-toolbar.component';
import { Recipe } from './recipe.model';
import { RecipeService } from './recipe.service';
import { SearchRecipeToolbarComponent } from './search-recipe-toolbar/search-recipe-toolbar.component';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [
    NgIf,
    NgForOf,
    RouterLinkWithHref,
    AddRecipeToolbarComponent,
    SearchRecipeToolbarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section
      *ngIf="
        addRecipeModeEnabled;
        then addRecipeToolbar;
        else searchRecipeToolbar
      "
    ></section>

    @if (!recipes.length) {
      <p role="status">No recipes found.</p>
    }
    <ul
      class="grid grid-cols-1 flex-grow overflow-y-scroll md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 scroll-thin max-h-[calc(100vh-190px)] md:max-h-[calc(100vh-262px)] lg:max-h-[calc(100vh-194px)]"
    >
      <li *ngFor="let recipe of recipes">
        <a
          [routerLink]="[recipe.id, 'edit']"
          class="block h-full p-4 bg-gray-700 hover:bg-gray-500 active:bg-gray-600 rounded-md transition-all hover:ease-in hover:cursor-pointer select-none"
        >
          {{ recipe.name }}
        </a>
      </li>
    </ul>

    <ng-template #addRecipeToolbar>
      <app-add-recipe-toolbar
        (add)="addRecipe($event)"
        (cancelled)="disableAddRecipeMode()"
      ></app-add-recipe-toolbar>
    </ng-template>

    <ng-template #searchRecipeToolbar>
      <app-search-recipe-toolbar
        (searchTextChange)="searchForRecipes($event)"
        (addClick)="enableAddRecipeMode()"
      ></app-search-recipe-toolbar>
    </ng-template>
  `,
})
export class RecipesComponent implements OnInit {
  protected readonly store = inject(RecipeBookService);
  private readonly recipeService = inject(RecipeService);

  protected recipes: Recipe[] = [];
  protected addRecipeModeEnabled = false;

  ngOnInit(): void {
    this.getRecipes();
  }

  private getRecipes(): void {
    this.recipeService
      .getRecipes()
      .subscribe((recipes) => (this.recipes = recipes));
  }

  protected enableAddRecipeMode(): void {
    this.addRecipeModeEnabled = true;
  }

  protected disableAddRecipeMode(): void {
    this.addRecipeModeEnabled = false;
    this.store.editError.set('');
    this.getRecipes();
  }

  protected searchForRecipes(searchText: string) {
    if (searchText.trim() === '') {
      this.getRecipes();
      return;
    }

    this.recipeService
      .searchRecipes(searchText)
      .subscribe((recipes) => (this.recipes = recipes));
  }

  protected addRecipe(recipeName: string) {
    this.recipeService
      .addRecipe(recipeName)
      .subscribe(() => this.disableAddRecipeMode());
  }
}
