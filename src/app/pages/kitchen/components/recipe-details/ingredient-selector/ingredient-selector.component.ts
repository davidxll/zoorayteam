import { NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { Ingredient } from '../../../models/ingredient.model';
import { RecipeIngredient } from '../../../models/recipe-details.model';
import { IngredientService } from '../../../services/ingredient.service';

@Component({
  selector: 'app-ingredient-selector',
  standalone: true,
  imports: [NgForOf, FormsModule],
  template: `
    <div class="mt-4 grid grid-cols-12 gap-5">
      <main class="bg-gray-800 rounded-md p-3 border-2 border-gray-700 lg:col-span-6 col-span-12">
        <h2 class="text-lg font-semibold">Search for Ingredient</h2>
        <div class="toolbar mb-4">
          <div class="toolbar-input">
            <div class="toolbar-icon-green">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              [ngModel]="searchText"
              (ngModelChange)="onSearchTextChange($event)"
              type="text"
              placeholder="Search for a ingredient...">
          </div>
        </div>
        <ul>
          <li *ngFor="let result of searchResult" class="mb-1 flex justify-between items-center pl-4 p-1 rounded-md transition-all ease-in hover:bg-gray-700">
            <span>{{result.name}}</span>
            <button class="btn-blue sm:mr-5" (click)="addIngredientToList(result)">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" class="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </li>
        </ul>
      </main>
      <aside class="bg-gray-800 rounded-md p-3 border-2 border-gray-700 lg:col-span-6 col-span-12">
        <h2 class="text-lg font-semibold">Ingredient List</h2>
        <ul>
          <li class="flex justify-end items-center mb-1 group" *ngFor="let recipeIngreident of ingredientList">
            <input type="number" class="w-16 mr-2 p-2 bg-gray-900 border-2 border-gray-800 rounded-md" [(ngModel)]="recipeIngreident.amount">
            <input class="w-36 mr-5 p-2 bg-gray-900 border-2 border-gray-800 rounded-md" [(ngModel)]="recipeIngreident.unitOfMeasure">
            <span class="flex-grow mr-4">{{recipeIngreident.ingredient.name}}</span>
            <button class="text-red-500 ease-out sm:opacity-0 transition-all group-hover:opacity-100 focus:opacity-100" (click)="deleteIngredientFromList(recipeIngreident)">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </li>
        </ul>
      </aside>
    </div>
  `
})
export class IngredientSelectorComponent implements OnChanges {

  @Input() ingredientList: RecipeIngredient[];
  @Output() onIngredientListChange = new EventEmitter<RecipeIngredient[]>();

  searchText: string
  searchResult: Ingredient[]

  constructor(private ingredientService: IngredientService) { }

  ngOnChanges(): void {
    this.getTopFiveIngredient();
  }

  getTopFiveIngredient(): void {
    this.ingredientService.getIngredients()
      .subscribe(ingredients => this.searchResult = this.filterSearchResultByRecipeIngredients(ingredients));
  }

  onSearchTextChange(searchText: string): void {
    if (!searchText || !searchText.trim()) {
      this.getTopFiveIngredient();
      return;
    }

    this.ingredientService.searchIngredients(searchText)
      .subscribe(result =>
        this.searchResult = this.filterSearchResultByRecipeIngredients(result));
  }

  addIngredientToList(ingredient: Ingredient): void {
    const recipeIngredient = new RecipeIngredient();
    recipeIngredient.ingredient = ingredient;

    this.ingredientList.push(recipeIngredient);
    this.searchResult = this.searchResult.filter(r => ingredient.id !== r.id);
    this.onIngredientListChange.emit(this.ingredientList);
  }

  filterSearchResultByRecipeIngredients(ingredients: Ingredient[]): Ingredient[] {
    return ingredients
      .filter(i => !this.ingredientList
        .map(i => i.ingredient.id)
        .includes(i.id))
      .splice(0, 5);
  }

  deleteIngredientFromList(recipeIngredient: RecipeIngredient): void {
    this.onSearchTextChange(this.searchText);
    this.ingredientList = this.ingredientList.filter(r => recipeIngredient.ingredient.id !== r.ingredient.id);
    this.onIngredientListChange.emit(this.ingredientList);
  }
}
