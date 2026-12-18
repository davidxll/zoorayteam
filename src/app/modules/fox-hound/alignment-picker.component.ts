import { NgForOf } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { alignments, CatalogRow, FoxHoundStateService } from './fox-hound-state.service';

const options = alignments.map((label, index) => {
  const shade = Math.round(255 * (1 - index / (alignments.length - 1)));
  return {
    label,
    backgroundColor: `rgb(${shade}, ${shade}, ${shade})`,
    color: shade >= 118 ? '#000' : '#fff'
  };
});

@Component({
  selector: 'app-alignment-picker',
  standalone: true,
  imports: [NgForOf],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <select #picker [attr.aria-label]="'Alignment for ' + book().title"
      class="rounded-full border-gray-500 px-3 py-1 text-sm font-medium bg-gray-800 text-white"
      style="background-image: none; appearance: auto"
      [style.backgroundColor]="selected()?.backgroundColor" [style.color]="selected()?.color"
      (keydown)="$event.key !== 'Tab' && $event.stopPropagation()"
      (change)="choose(picker.selectedIndex)">
      <option disabled hidden [selected]="!selected()" value="">Select alignment</option>
      <option *ngFor="let option of options" [selected]="option === selected()"
        [style.backgroundColor]="option.backgroundColor" [style.color]="option.color"
        [value]="option.label">{{ option.label }}</option>
    </select>
  `
})
export class AlignmentPickerComponent {
  readonly book = input.required<CatalogRow>();
  readonly options = options;
  readonly selected = computed(() => options.find(option => option.label === this.book().alignment));

  constructor(private state: FoxHoundStateService) {}

  choose(index: number): void {
    // The disabled placeholder occupies the first slot.
    if (index > 0) this.state.setAlignment(this.book().id, options[index - 1].label);
  }
}
