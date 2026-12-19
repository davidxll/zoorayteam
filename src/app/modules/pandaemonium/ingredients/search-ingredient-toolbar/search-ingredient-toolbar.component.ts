import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-search-ingredient-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="toolbar mb-4">
      <div class="toolbar-input">
        <div class="toolbar-icon-green">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          #query
          (input)="searchTextChange.emit(query.value)"
          type="text"
          aria-label="Search ingredient"
          placeholder="Search for an ingredient..."
        />
      </div>

      <button
        aria-label="Add ingredient"
        class="btn-green"
        (click)="addClick.emit()"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          class="w-6 h-6"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </button>
    </div>
  `,
})
export class SearchIngredientToolbarComponent {
  readonly searchTextChange = output<string>();
  readonly addClick = output<void>();
}
