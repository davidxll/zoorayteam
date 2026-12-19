import { NgForOf, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RecipeBookService } from '../recipe-book.service';
import { AddIngredientToolbarComponent } from './add-ingredient-toolbar/add-ingredient-toolbar.component';
import { Ingredient } from './ingredient.model';
import { IngredientService } from './ingredient.service';
import { SearchIngredientToolbarComponent } from './search-ingredient-toolbar/search-ingredient-toolbar.component';
@Component({
  selector: 'app-ingredients',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgForOf,
    AddIngredientToolbarComponent,
    SearchIngredientToolbarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section
      *ngIf="
        addIngredientModeEnabled;
        then addIngredientToolbar;
        else searchIngredientToolbar
      "
    ></section>

    @if (!ingredients.length) {
      <p role="status">No ingredients found.</p>
    }
    <ul
      class="grid grid-cols-1 flex-grow overflow-y-scroll md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 scroll-thin max-h-[calc(100vh-190px)] md:max-h-[calc(100vh-262px)] lg:max-h-[calc(100vh-194px)]"
    >
      <li
        *ngFor="let ingredient of ingredients"
        class="p-4 bg-gray-700 rounded-md transition-all hover:ease-in select-none flex justify-between"
      >
        @if (editing === ingredient.id) {
          <input
            aria-label="Ingredient name"
            class="bg-gray-900 min-w-0 w-full"
            [(ngModel)]="draft"
          />
          <button class="mx-2" (click)="rename()">Save</button>
          <button (click)="cancelRename()">Cancel</button>
        } @else {
          <span class="flex-1 break-all">{{ ingredient.name }}</span>
          <button
            class="mx-2"
            aria-label="Rename {{ ingredient.name }}"
            (click)="editing = ingredient.id; draft = ingredient.name"
          >
            Rename
          </button>
          <button
            aria-label="Delete {{ ingredient.name }}"
            (click)="deleteIngredient(ingredient.id)"
          >
            <img class="h-6 w-6" src="./assets/icons/trash.svg" alt="" />
          </button>
        }
      </li>
    </ul>

    <ng-template #addIngredientToolbar>
      <app-add-ingredient-toolbar
        (add)="addIngredient($event)"
        (cancelled)="disableAddIngredientMode()"
      ></app-add-ingredient-toolbar>
    </ng-template>

    <ng-template #searchIngredientToolbar>
      <app-search-ingredient-toolbar
        (searchTextChange)="searchForIngredients($event)"
        (addClick)="enableAddIngredientMode()"
      ></app-search-ingredient-toolbar>
    </ng-template>
  `,
})
export class IngredientsComponent implements OnInit {
  protected readonly store = inject(RecipeBookService);
  private readonly ingredientService = inject(IngredientService);

  protected ingredients: Ingredient[] = [];
  protected addIngredientModeEnabled = false;

  ngOnInit(): void {
    this.getIngredients();
  }

  private getIngredients(): void {
    this.ingredientService
      .getIngredients()
      .subscribe((ingredients) => (this.ingredients = ingredients));
  }

  protected addIngredient(ingredient: string): void {
    this.ingredientService
      .saveIngredient(ingredient)
      .subscribe(() => this.disableAddIngredientMode());
  }

  protected enableAddIngredientMode(): void {
    this.cancelRename();
    this.query = '';
    this.getIngredients();
    this.addIngredientModeEnabled = true;
  }

  protected disableAddIngredientMode(): void {
    this.addIngredientModeEnabled = false;
    this.store.editError.set('');
    this.getIngredients();
  }

  protected searchForIngredients(searchText: string): void {
    this.query = searchText;
    if (searchText.trim() === '') {
      this.getIngredients();
      return;
    }

    this.ingredientService
      .searchIngredients(searchText)
      .subscribe((ingredients) => (this.ingredients = ingredients));
  }

  protected editing?: number;
  protected draft = '';
  private query = '';
  protected cancelRename() {
    this.editing = undefined;
    this.store.editError.set('');
  }
  protected rename() {
    this.ingredientService
      .saveIngredient(this.draft, this.editing)
      .subscribe(() => {
        this.cancelRename();
        this.searchForIngredients(this.query);
      });
  }
  protected deleteIngredient(id: number) {
    this.ingredientService.deletionWarning(id).subscribe((message) => {
      if (confirm(message)) {
        this.ingredientService
          .deleteIngredient(id)
          .subscribe(() => this.searchForIngredients(this.query));
      }
    });
  }
}
