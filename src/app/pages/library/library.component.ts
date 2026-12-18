import { LowerCasePipe, NgForOf, NgIf } from '@angular/common';
import { RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ColDef, createGrid, GridApi, ICellRendererParams } from 'ag-grid-community';
import { forkJoin, Subscription } from 'rxjs';

const alignments = [
  'Lawful Good (LG)', 'Neutral Good (NG)', 'Chaotic Good (CG)',
  'Lawful Neutral (LN)', 'True Neutral (N)', 'Chaotic Neutral (CN)',
  'Lawful Evil (LE)', 'Neutral Evil (NE)', 'Chaotic Evil (CE)'
] as const;

interface Book {
  id: number;
  title: string;
  author: string;
  alignment?: typeof alignments[number];
  libraryId: number;
  borrowerId: number | null;
}

interface NamedRecord {
  id: number;
  name: string;
}

interface CatalogRow extends Book {
  library: string;
  status: string;
  borrower: string;
}

interface PatronRow extends NamedRecord {
  borrowed: number;
  titles: string;
  libraries: string;
}

interface LibraryRow extends NamedRecord {
  total: number;
  available: number;
  borrowed: number;
}

type Row = CatalogRow | PatronRow | LibraryRow;

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [NgIf, NgForOf, LowerCasePipe, RouterLinkWithHref, RouterLinkActive],
  template: `
    <div class="container mx-auto grid grid-cols-12 gap-4 pb-6">
      <nav aria-label="Library" class="col-span-12 lg:col-span-2">
        <ul class="flex lg:flex-col gap-1">
          <li *ngFor="let item of sections" class="flex-grow">
            <a [routerLink]="['/library', item | lowercase]" routerLinkActive="bg-purple-800 font-semibold"
               #link="routerLinkActive" [attr.aria-current]="link.isActive ? 'page' : null"
               [class.hover:bg-gray-700]="!link.isActive"
               class="block rounded-md py-3 px-2 lg:px-3 text-center lg:text-left transition">{{ item }}</a>
          </li>
        </ul>
      </nav>
      <main class="col-span-12 lg:col-span-10 min-w-0">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h1 class="mb-0">{{ title }}</h1>
        <input type="search" [attr.aria-label]="'Search ' + title" placeholder="Search {{ title | lowercase }}"
          class="rounded-md px-3 py-2 text-gray-900 w-full sm:w-72"
          #search (input)="grid?.setGridOption('quickFilterText', search.value)">
      </div>
      <p *ngIf="failed" role="alert">Couldn’t load the catalog. Refresh the page to try again.</p>
      <div #catalog [hidden]="failed" class="ag-theme-quartz-dark h-[68vh]"></div>
      </main>
    </div>
  `
})
export class LibraryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('catalog') catalog: ElementRef<HTMLElement>;
  readonly sections = ['Books', 'Patrons', 'Libraries'];
  readonly title: string = this.route.snapshot.data['title'];
  grid?: GridApi<Row>;
  failed = false;
  private request: Subscription;

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngAfterViewInit(): void {
    // Use the Community API because the v31 Angular wrapper requires Angular 14+.
    this.grid = createGrid<Row>(this.catalog.nativeElement, {
      getRowId: ({ data }) => String(data.id),
      defaultColDef: { sortable: true, filter: true, resizable: true, flex: 1, minWidth: 150 },
      columnDefs: this.columns()
    });

    this.request = forkJoin({
      books: this.http.get<Book[]>('assets/mock/books.json'),
      libraries: this.http.get<NamedRecord[]>('assets/mock/libraries.json'),
      patrons: this.http.get<NamedRecord[]>('assets/mock/patrons.json')
    }).subscribe({
      next: ({ books, libraries, patrons }) => {
        const branches = new Map(libraries.map(l => [l.id, l.name]));
        const names = new Map(patrons.map(p => [p.id, p.name]));
        const catalog = books.map(book => ({
          ...book,
          library: branches.get(book.libraryId) ?? 'Unknown',
          status: book.borrowerId === null ? 'Available' : 'Borrowed',
          borrower: book.borrowerId === null ? '—' : names.get(book.borrowerId) ?? 'Unknown'
        }));
        this.grid?.setGridOption('rowData', this.rows(catalog, patrons, libraries));
      },
      error: () => this.failed = true
    });
  }

  private rows(books: CatalogRow[], patrons: NamedRecord[], libraries: NamedRecord[]): Row[] {
    if (this.title === 'Patrons') {
      return patrons.map(patron => {
        const loans = books.filter(book => book.borrowerId === patron.id);
        return {
          ...patron,
          borrowed: loans.length,
          titles: loans.map(book => book.title).join(', ') || '—',
          libraries: Array.from(new Set(loans.map(book => book.library))).join(', ') || '—'
        };
      });
    }
    if (this.title === 'Libraries') {
      return libraries.map(library => {
        const copies = books.filter(book => book.libraryId === library.id);
        const borrowed = copies.filter(book => book.borrowerId !== null).length;
        return { ...library, total: copies.length, available: copies.length - borrowed, borrowed };
      });
    }
    return books;
  }

  private columns(): ColDef<Row>[] {
    if (this.title === 'Patrons') {
      return [
        { field: 'name', headerName: 'Patron', sort: 'asc' },
        { field: 'borrowed', headerName: 'On loan', minWidth: 115, maxWidth: 125 },
        { field: 'titles', headerName: 'Borrowed books', flex: 2, minWidth: 210, wrapText: true, autoHeight: true },
        { field: 'libraries', flex: 2, minWidth: 200, wrapText: true, autoHeight: true },
        { field: 'id', headerName: 'Patron ID', minWidth: 125, maxWidth: 130 }
      ];
    }
    if (this.title === 'Libraries') {
      return [
        { field: 'name', headerName: 'Library', sort: 'asc', flex: 2, minWidth: 195 },
        { field: 'total', headerName: 'Total books' },
        { field: 'available' },
        { field: 'borrowed' },
        { field: 'id', headerName: 'Library ID' }
      ];
    }
    return [
        { field: 'title', flex: 2, minWidth: 260, sort: 'asc' },
        { field: 'author', minWidth: 180 },
        {
          field: 'alignment',
          headerName: 'Alignment',
          minWidth: 205,
          editable: true,
          cellRenderer: ({ data, value, node }: ICellRendererParams<CatalogRow>) => {
            const select = document.createElement('select');
            select.setAttribute('aria-label', `Alignment for ${data?.title ?? 'book'}`);
            select.className = 'w-full rounded px-2 py-1 text-sm bg-gray-800 text-white';
            const placeholder = new Option('Select alignment', '');
            placeholder.disabled = true;
            select.add(placeholder);
            for (const alignment of alignments) {
              select.add(new Option(alignment, alignment));
            }
            select.value = value ?? '';
            select.onkeydown = event => {
              if (event.key !== 'Tab') event.stopPropagation();
            };
            select.onchange = () => node.setDataValue('alignment', select.value);
            return select;
          },
          cellEditor: 'agSelectCellEditor',
          cellEditorParams: { values: alignments }
        },
        { field: 'library', minWidth: 185 },
        { field: 'status', cellStyle: ({ value }) => ({
          color: value === 'Available' ? '#86efac' : '#fcd34d'
        }) },
        { field: 'borrower' },
        { field: 'id', headerName: 'Book ID', minWidth: 110, maxWidth: 115 }
    ];
  }

  ngOnDestroy(): void {
    this.request.unsubscribe();
    this.grid?.destroy();
  }
}
