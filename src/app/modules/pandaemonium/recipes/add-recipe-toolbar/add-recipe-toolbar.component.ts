import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-recipe-toolbar',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="toolbar mb-4">
      <div class="toolbar-input">
        <div class="toolbar-icon-blue">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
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
        </div>
        <input
          [(ngModel)]="recipeName"
          (keypress)="
            isRecipeNameValid() && $event.key === 'Enter'
              ? onAddClicked()
              : null
          "
          type="text"
          maxlength="50"
          aria-label="recipe name"
          placeholder="Enter new recipe name"
        />
      </div>

      <div class="btn-container">
        <button
          class="btn-blue"
          [disabled]="!isRecipeNameValid()"
          (click)="onAddClicked()"
        >
          Add
        </button>
        <button class="btn-cancel" (click)="cancelled.emit()">Cancel</button>
      </div>
    </div>
  `,
})
export class AddRecipeToolbarComponent {
  readonly add = output<string>();
  readonly cancelled = output<void>();

  protected recipeName = '';

  protected onAddClicked() {
    this.add.emit(this.recipeName);
    this.recipeName = '';
  }

  protected isRecipeNameValid() {
    return this.recipeName && this.recipeName.trim().length !== 0;
  }
}
