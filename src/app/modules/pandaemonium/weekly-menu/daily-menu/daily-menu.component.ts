import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Recipe } from '../../recipes/recipe.model';
import { WeeklyMenuItem } from '../weekly-menu.model';
@Component({
  selector: 'app-daily-menu',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: ` <div class="bg-gray-700 rounded-md p-4">
    <h3 class="text-lg font-semibold">{{ item().day }}</h3>
    @for (slot of slots; track slot) {
      <label class="flex items-center gap-3 mt-2">
        <span class="w-16 capitalize">{{ slot }}</span>
        <select
          class="flex-1 min-w-0 rounded bg-gray-900"
          aria-label="{{ item().day }} {{ slot }}"
          [ngModel]="item()[slot]?.id ?? null"
          (ngModelChange)="assign(slot, $event)"
        >
          <option [ngValue]="null">No {{ slot }} selected</option>
          @for (recipe of recipes(); track recipe.id) {
            <option [ngValue]="recipe.id">{{ recipe.name }}</option>
          }
        </select></label
      >
    }
  </div>`,
})
export class DailyMenuComponent {
  readonly item = input.required<WeeklyMenuItem>();
  readonly recipes = input.required<Recipe[]>();
  protected readonly slots = ['lunch', 'dinner'] as const;
  protected assign(slot: 'lunch' | 'dinner', id: number | null) {
    const recipe = this.recipes().find((r) => r.id === id);
    this.item()[slot] = recipe ? { id: recipe.id, name: recipe.name } : null;
  }
}
