import { RecipeBookService } from '../recipe-book.service';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WeeklyMenuItem } from './weekly-menu.model';
import { AlertService } from 'src/app/shared/alerts/alert.service';
import { AlertMessage } from 'src/app/shared/alerts/alert-message.model';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class WeeklyMenuService {
  constructor(
    private store: RecipeBookService,
    private alertService: AlertService
  ) { }

  getWeeklyMenu(): Observable<WeeklyMenuItem[]> {
    return this.store.read(book => book.menu);
  }

  updateWeeklyMenu(weeklyMenu: WeeklyMenuItem[]): Observable<void> {
    return this.store.update(book => {
      book.menu = weeklyMenu.map(({ day, lunch, dinner }) => ({
        day,
        lunch: lunch && { id: lunch.id, name: lunch.name },
        dinner: dinner && { id: dinner.id, name: dinner.name }
      }));
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Updated Weekly Menu`,
            icon: 'switch-vertical',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        })
      );
  }
}
