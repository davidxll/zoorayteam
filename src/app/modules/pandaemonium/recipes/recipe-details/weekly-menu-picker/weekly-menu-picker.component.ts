import { NgForOf, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

import { WeeklyMenuItem } from '../../../weekly-menu/weekly-menu.model';

@Component({
  selector: 'app-weekly-menu-picker',
  standalone: true,
  imports: [NgIf, NgForOf],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="hidden sm:block">
      <section class="border-2 rounded-md border-gray-700 overflow-hidden">
        <header
          class="grid text-center grid-cols-8 font-semibold bg-green-700 rounded-t-md"
        >
          <span class="py-3 flex items-center justify-center">Weekly Menu</span>
          <span
            class="py-3 flex items-center justify-center"
            *ngFor="let item of weeklyMenu()"
            >{{ item.day }}</span
          >
        </header>
        <section class="grid text-center grid-cols-8">
          <span class="py-3 flex items-center justify-center bg-gray-900"
            >Lunch</span
          >
          <span
            class="py-3 flex items-center justify-center bg-gray-800"
            *ngFor="let item of weeklyMenu()"
          >
            <span
              class="py-3 flex items-center justify-center"
              *ngIf="item.lunch && item.lunch.id !== recipeId()"
              >{{ item.lunch.name }}</span
            >
            <button
              aria-label="{{ item.lunch ? 'Remove from' : 'Add to' }} {{
                item.day
              }} Lunch"
              (click)="addToLunch.emit(item)"
              class="btn-green-outline"
              *ngIf="!item.lunch || item.lunch.id === recipeId()"
            >
              {{ item.lunch ? 'Remove' : 'Add' }}
            </button>
          </span>
        </section>
        <section class="grid text-center grid-cols-8">
          <span class="py-3 flex items-center justify-center bg-gray-900"
            >Dinner</span
          >
          <span
            class="py-3 flex items-center justify-center bg-gray-800"
            *ngFor="let item of weeklyMenu()"
          >
            <span
              class="py-3 flex items-center justify-center"
              *ngIf="item.dinner && item.dinner.id !== recipeId()"
              >{{ item.dinner.name }}</span
            >
            <button
              aria-label="{{ item.dinner ? 'Remove from' : 'Add to' }} {{
                item.day
              }} Dinner"
              (click)="addToDinner.emit(item)"
              class="btn-green-outline"
              *ngIf="!item.dinner || item.dinner.id === recipeId()"
            >
              {{ item.dinner ? 'Remove' : 'Add' }}
            </button>
          </span>
        </section>
      </section>
    </div>

    <div class="block sm:hidden">
      <section class="border-2 rounded-md border-gray-700 overflow-hidden">
        <header
          class="grid text-center grid-cols-3 font-semibold bg-green-700 rounded-t-md"
        >
          <span class="py-3 flex items-center justify-center">Weekly Menu</span>
          <span class="py-3 flex items-center justify-center">Lunch</span>
          <span class="py-3 flex items-center justify-center">Dinner</span>
        </header>
        <section
          *ngFor="let item of weeklyMenu()"
          class="grid text-center grid-cols-3"
        >
          <span class="py-3 flex items-center justify-center bg-gray-900">{{
            item.day
          }}</span>
          <span class="py-3 flex items-center justify-center bg-gray-800">
            <span
              class="py-3 flex items-center justify-center"
              *ngIf="item.lunch && item.lunch.id !== recipeId()"
              >{{ item.lunch.name }}</span
            >
            <button
              aria-label="{{ item.lunch ? 'Remove from' : 'Add to' }} {{
                item.day
              }} Lunch"
              (click)="addToLunch.emit(item)"
              class="btn-green-outline"
              *ngIf="!item.lunch || item.lunch.id === recipeId()"
            >
              {{ item.lunch ? 'Remove' : 'Add' }}
            </button>
          </span>
          <span class="py-3 flex items-center justify-center bg-gray-800">
            <span
              class="py-3 flex items-center justify-center"
              *ngIf="item.dinner && item.dinner.id !== recipeId()"
              >{{ item.dinner.name }}</span
            >
            <button
              aria-label="{{ item.dinner ? 'Remove from' : 'Add to' }} {{
                item.day
              }} Dinner"
              (click)="addToDinner.emit(item)"
              class="btn-green-outline"
              *ngIf="!item.dinner || item.dinner.id === recipeId()"
            >
              {{ item.dinner ? 'Remove' : 'Add' }}
            </button>
          </span>
        </section>
      </section>
    </div>
  `,
})
export class WeeklyMenuPickerComponent {
  readonly recipeId = input.required<number>();
  readonly weeklyMenu = input.required<WeeklyMenuItem[]>();
  readonly addToLunch = output<WeeklyMenuItem>();
  readonly addToDinner = output<WeeklyMenuItem>();
}
