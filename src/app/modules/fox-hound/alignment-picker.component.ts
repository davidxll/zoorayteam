import { NgForOf } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';

import {
  ALIGNMENTS,
  CatalogRow,
  FoxHoundStateService,
} from './fox-hound-state.service';

const OPTIONS = ALIGNMENTS.map((label, index) => {
  const shade = Math.round(255 * (1 - index / (ALIGNMENTS.length - 1)));
  return {
    label,
    backgroundColor: `rgb(${shade}, ${shade}, ${shade})`,
    color: shade >= 118 ? '#000' : '#fff',
  };
});

@Component({
  selector: 'app-alignment-picker',
  standalone: true,
  imports: [NgForOf],
  template: `
    <select
      #picker
      [attr.aria-label]="'Alignment for ' + book().title"
      class="rounded-full border-gray-500 px-3 py-1 text-sm font-medium bg-gray-800 text-white"
      style="background-image: none; appearance: auto"
      [style.backgroundColor]="selected()?.backgroundColor"
      [style.color]="selected()?.color"
      (keydown)="$event.key !== 'Tab' && $event.stopPropagation()"
      (change)="choose(picker.selectedIndex)"
    >
      <option disabled hidden [selected]="!selected()" value="">
        Select alignment
      </option>
      <option
        *ngFor="let option of options"
        [selected]="option === selected()"
        [style.backgroundColor]="option.backgroundColor"
        [style.color]="option.color"
        [value]="option.label"
      >
        {{ option.label }}
      </option>
    </select>
  `,
})
export class AlignmentPickerComponent {
  private readonly state = inject(FoxHoundStateService);
  readonly book = input.required<CatalogRow>();
  protected readonly options = OPTIONS;
  protected readonly selected = computed(() =>
    OPTIONS.find((option) => option.label === this.book().alignment),
  );

  protected choose(index: number): void {
    // The disabled placeholder occupies the first slot.
    if (index > 0) {
      this.state.setAlignment(this.book().id, OPTIONS[index - 1].label);
    }
  }
}
