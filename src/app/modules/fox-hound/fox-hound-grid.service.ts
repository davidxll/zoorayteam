import { inject, Injectable, OnDestroy, ViewContainerRef } from '@angular/core';
import {
  AllCommunityModule,
  ColDef,
  createGrid,
  GridApi,
  ICellRendererParams,
  ModuleRegistry,
} from 'ag-grid-community';
import { FOX_HOUND_GRID_THEME } from 'src/styles/themes/fox-hound-grid.theme';

import { AlignmentPickerComponent } from './alignment-picker.component';
import { CatalogRow, Row, Section } from './fox-hound-state.service';

ModuleRegistry.registerModules([AllCommunityModule]);

@Injectable()
export class FoxHoundGridService implements OnDestroy {
  private readonly cells = inject(ViewContainerRef);
  private grid?: GridApi<Row>;

  mount(
    host: HTMLElement,
    section: Section,
    rows: Row[],
    search: string,
  ): void {
    this.grid = createGrid<Row>(host, {
      theme: FOX_HOUND_GRID_THEME,
      rowData: rows,
      quickFilterText: search,
      getRowId: ({ data }) => String(data.id),
      defaultColDef: {
        sortable: true,
        filter: true,
        resizable: true,
        flex: 1,
        minWidth: 150,
      },
      columnDefs: this.columns(section),
    });
  }

  setRows(rows: Row[]): void {
    this.grid?.setGridOption('rowData', rows);
  }

  setSearch(search: string): void {
    this.grid?.setGridOption('quickFilterText', search);
  }

  private columns(section: Section): ColDef<Row>[] {
    if (section === 'Patrons') {
      return [
        { field: 'name', headerName: 'Patron', sort: 'asc' },
        {
          field: 'borrowed',
          headerName: 'On loan',
          minWidth: 115,
          maxWidth: 125,
        },
        {
          field: 'titles',
          headerName: 'Borrowed books',
          flex: 2,
          minWidth: 210,
          wrapText: true,
          autoHeight: true,
        },
        {
          field: 'libraries',
          flex: 2,
          minWidth: 200,
          wrapText: true,
          autoHeight: true,
        },
        { field: 'id', headerName: 'Patron ID', minWidth: 125, maxWidth: 130 },
      ];
    }
    if (section === 'Libraries') {
      return [
        {
          field: 'name',
          headerName: 'Library',
          sort: 'asc',
          flex: 2,
          minWidth: 195,
        },
        { field: 'total', headerName: 'Total books' },
        { field: 'available' },
        { field: 'borrowed' },
        { field: 'id', headerName: 'Library ID' },
      ];
    }
    const cells = this.cells;
    return [
      { field: 'title', flex: 2, minWidth: 260, sort: 'asc' },
      { field: 'author', minWidth: 180 },
      { field: 'library', minWidth: 185 },
      {
        field: 'status',
        cellClassRules: {
          'book-available': ({ value }) => value === 'Available',
          'book-borrowed': ({ value }) => value === 'Borrowed',
        },
      },
      { field: 'borrower' },
      { field: 'id', headerName: 'Book ID', minWidth: 110, maxWidth: 115 },
      {
        field: 'alignment',
        headerName: 'Alignment',
        minWidth: 235,
        // AG Grid Community owns each renderer's lifetime.
        cellRenderer: class {
          private readonly picker = cells.createComponent(
            AlignmentPickerComponent,
          );

          init(params: ICellRendererParams<CatalogRow>): void {
            this.refresh(params);
          }

          refresh({ data }: ICellRendererParams<CatalogRow>): boolean {
            if (!data) {
              return false;
            }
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
        },
      },
    ];
  }

  ngOnDestroy(): void {
    this.grid?.destroy();
  }
}
