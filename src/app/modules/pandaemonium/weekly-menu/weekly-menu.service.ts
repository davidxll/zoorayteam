import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AlertService } from 'src/app/shared/alerts/alert.service';

import { RecipeBookService } from '../recipe-book.service';
import { WeeklyMenuItem } from './weekly-menu.model';

@Injectable({
  providedIn: 'root',
})
export class WeeklyMenuService {
  private readonly store = inject(RecipeBookService);
  private readonly alertService = inject(AlertService);

  getWeeklyMenu(): Observable<WeeklyMenuItem[]> {
    return this.store.read((book) => book.menu);
  }

  updateWeeklyMenu(weeklyMenu: WeeklyMenuItem[]): Observable<void> {
    return this.store
      .update((book) => {
        book.menu = structuredClone(weeklyMenu);
      })
      .pipe(
        tap(() =>
          this.alertService.success(`Updated Weekly Menu`, 'switch-vertical'),
        ),
      );
  }
}
