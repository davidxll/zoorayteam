import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

import { FoxHoundGridService } from './fox-hound-grid.service';
import { Row, Section } from './fox-hound-state.service';

@Directive({
  selector: '[appFoxHoundGrid]',
  providers: [FoxHoundGridService],
})
export class FoxHoundGridDirective implements AfterViewInit, OnChanges {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly grid = inject(FoxHoundGridService);
  readonly section = input.required<Section>();
  readonly rows = input.required<Row[]>();
  readonly search = input('');

  ngAfterViewInit(): void {
    this.grid.mount(
      this.host.nativeElement,
      this.section(),
      this.rows(),
      this.search(),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['rows']) {
      this.grid.setRows(this.rows());
    }
    if (changes['search']) {
      this.grid.setSearch(this.search());
    }
  }
}
