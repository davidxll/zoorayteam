import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, forkJoin, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';

export const ALIGNMENTS = [
  'Lawful Good (LG)',
  'Neutral Good (NG)',
  'Chaotic Good (CG)',
  'Lawful Neutral (LN)',
  'True Neutral (N)',
  'Chaotic Neutral (CN)',
  'Lawful Evil (LE)',
  'Neutral Evil (NE)',
  'Chaotic Evil (CE)',
] as const;

export type Alignment = (typeof ALIGNMENTS)[number];
export const SECTIONS = ['Books', 'Patrons', 'Libraries'] as const;
export type Section = (typeof SECTIONS)[number];

interface Book {
  id: number;
  title: string;
  author: string;
  alignment?: Alignment;
  libraryId: number;
  borrowerId: number | null;
}

interface NamedRecord {
  id: number;
  name: string;
}

export interface CatalogRow extends Book {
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

export type Row = CatalogRow | PatronRow | LibraryRow;

@Injectable({ providedIn: 'root' })
export class FoxHoundStateService {
  private readonly http = inject(HttpClient);
  private readonly edits = new BehaviorSubject<ReadonlyMap<number, Alignment>>(
    new Map(),
  );
  private readonly catalog = forkJoin({
    books: this.http.get<Book[]>('assets/mock/books.json'),
    libraries: this.http.get<NamedRecord[]>('assets/mock/libraries.json'),
    patrons: this.http.get<NamedRecord[]>('assets/mock/patrons.json'),
  }).pipe(
    map(({ books, libraries, patrons }) => {
      const branches = new Map(libraries.map((l) => [l.id, l.name]));
      const names = new Map(patrons.map((p) => [p.id, p.name]));
      const catalog = books.map((book) => ({
        ...book,
        library: branches.get(book.libraryId) ?? 'Unknown',
        status: book.borrowerId === null ? 'Available' : 'Borrowed',
        borrower:
          book.borrowerId === null
            ? '—'
            : (names.get(book.borrowerId) ?? 'Unknown'),
      }));
      return { catalog, libraries, patrons };
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  setAlignment(id: number, alignment: Alignment): void {
    this.edits.next(new Map(this.edits.value).set(id, alignment));
  }

  view(section: Section) {
    return combineLatest([this.catalog, this.edits]).pipe(
      map(([{ catalog, patrons, libraries }, edits]) => ({
        failed: false,
        rows: this.rows(section, catalog, patrons, libraries, edits),
      })),
      catchError(() => of({ failed: true, rows: [] })),
    );
  }

  private rows(
    section: Section,
    books: CatalogRow[],
    patrons: NamedRecord[],
    libraries: NamedRecord[],
    edits: ReadonlyMap<number, Alignment>,
  ): Row[] {
    if (section === 'Patrons') {
      return patrons.map((patron) => {
        const loans = books.filter((book) => book.borrowerId === patron.id);
        return {
          ...patron,
          borrowed: loans.length,
          titles: loans.map((book) => book.title).join(', ') || '—',
          libraries:
            Array.from(new Set(loans.map((book) => book.library))).join(', ') ||
            '—',
        };
      });
    }
    if (section === 'Libraries') {
      return libraries.map((library) => {
        const copies = books.filter((book) => book.libraryId === library.id);
        const borrowed = copies.filter(
          (book) => book.borrowerId !== null,
        ).length;
        return {
          ...library,
          total: copies.length,
          available: copies.length - borrowed,
          borrowed,
        };
      });
    }
    return books.map((book) => {
      const alignment = edits.get(book.id);
      return alignment ? { ...book, alignment } : book;
    });
  }
}
