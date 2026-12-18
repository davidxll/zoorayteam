import { AfterViewInit, ChangeDetectionStrategy, Component, ComponentRef, ElementRef,
  input, OnChanges, OnDestroy, SimpleChanges, ViewContainerRef } from '@angular/core';
import { ColDef, createGrid, GridApi, ICellRendererParams } from 'ag-grid-community';
import { AlignmentPickerComponent } from './alignment-picker.component';
import { CatalogRow, Row, Section } from './fox-hound.state';

@Component({
  selector: 'app-fox-hound-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block ag-theme-quartz-dark h-[68vh]' },
  template: ''
})
export class FoxHoundGridComponent implements AfterViewInit, OnChanges, OnDestroy {
  readonly title = input.required<Section>();
  readonly rows = input.required<Row[]>();
  readonly search = input('');
  private grid?: GridApi<Row>;

  constructor(private catalog: ElementRef<HTMLElement>, private cells: ViewContainerRef) {}

  ngAfterViewInit(): void {
    this.grid = createGrid<Row>(this.catalog.nativeElement, {
      rowData: this.rows(),
      quickFilterText: this.search(),
      getRowId: ({ data }) => String(data.id),
      defaultColDef: { sortable: true, filter: true, resizable: true, flex: 1, minWidth: 150 },
      columnDefs: this.columns()
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['rows']) this.grid?.setGridOption('rowData', this.rows());
    if (changes['search']) this.grid?.setGridOption('quickFilterText', this.search());
  }

  private columns(): ColDef<Row>[] {
    if (this.title() === 'Patrons') {
      return [
        { field: 'name', headerName: 'Patron', sort: 'asc' },
        { field: 'borrowed', headerName: 'On loan', minWidth: 115, maxWidth: 125 },
        { field: 'titles', headerName: 'Borrowed books', flex: 2, minWidth: 210, wrapText: true, autoHeight: true },
        { field: 'libraries', flex: 2, minWidth: 200, wrapText: true, autoHeight: true },
        { field: 'id', headerName: 'Patron ID', minWidth: 125, maxWidth: 130 }
      ];
    }
    if (this.title() === 'Libraries') {
      return [
        { field: 'name', headerName: 'Library', sort: 'asc', flex: 2, minWidth: 195 },
        { field: 'total', headerName: 'Total books' },
        { field: 'available' },
        { field: 'borrowed' },
        { field: 'id', headerName: 'Library ID' }
      ];
    }
    const cells = this.cells;
    return [
        { field: 'title', flex: 2, minWidth: 260, sort: 'asc' },
        { field: 'author', minWidth: 180 },
        { field: 'library', minWidth: 185 },
        { field: 'status', cellStyle: ({ value }) => ({
          color: value === 'Available' ? '#86efac' : '#fcd34d'
        }) },
        { field: 'borrower' },
        { field: 'id', headerName: 'Book ID', minWidth: 110, maxWidth: 115 },
        {
          field: 'alignment',
          headerName: 'Alignment',
          minWidth: 235,
          // AG Grid Community owns each renderer's lifetime.
          cellRenderer: class {
            private picker: ComponentRef<AlignmentPickerComponent>;

            init(params: ICellRendererParams<CatalogRow>): void {
              this.picker = cells.createComponent(AlignmentPickerComponent);
              this.refresh(params);
            }

            refresh({ data }: ICellRendererParams<CatalogRow>): boolean {
              this.picker.setInput('book', data);
              this.picker.changeDetectorRef.detectChanges();
              return true;
            }

            getGui(): HTMLElement {
              return this.picker.location.nativeElement;
            }

            destroy(): void {
              this.picker.destroy();
            }
          }
        }
    ];
  }

  ngOnDestroy(): void {
    this.grid?.destroy();
  }
}
