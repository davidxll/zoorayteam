import { NgClass, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { AlertService } from './alert.service';
import { AlertMessage } from './alert-message.model';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [NgIf, NgClass],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div
      role="status"
      class="flex justify-center w-full text-center max-w-sm mx-auto rounded-md shadow-sm p-3 relative transition-all ease-in-out duration-300 ring-1 ring-white"
      [ngClass]="{
        'bg-green-700': alertMessage.level === 'success',
        'bg-yellow-700': alertMessage.level === 'warn',
        'bg-red-700': alertMessage.level === 'error',
        'bg-purple-700': alertMessage.level === 'ongoing',
        '-top-20': showAlert,
        'opacity-0 -top-10': !showAlert,
      }"
    >
      <img
        *ngIf="alertMessage.icon"
        src="./assets/icons/{{ alertMessage.icon }}.svg"
        alt=""
        class="w-6 h-6 mr-4 text-gray-200 dark:text-gray-600"
        [ngClass]="{ 'animate-spin': alertMessage.icon === 'spinner' }"
      />
      <p class="text-white font-medium text-center select-none">
        {{ showAlert ? alertMessage.message : '' }}
      </p>
    </div>
  `,
})
export class AlertComponent implements OnDestroy {
  private readonly alertService = inject(AlertService);

  private currentTimeout?: ReturnType<typeof setTimeout>;
  showAlert = false;
  protected alertMessage: AlertMessage = {
    message: '',
    level: 'dismiss',
  };

  constructor() {
    this.alertService.alert.pipe(takeUntilDestroyed()).subscribe((alert) => {
      this.alertMessage = alert;
      this.showAlertMessage();
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.currentTimeout);
  }

  private showAlertMessage(): void {
    clearTimeout(this.currentTimeout);

    if (this.alertMessage.level === 'dismiss') {
      this.showAlert = false;
      return;
    }

    this.showAlert = true;

    if (this.alertMessage.length) {
      this.currentTimeout = setTimeout(
        () => (this.showAlert = false),
        this.alertMessage.length,
      );
    }
  }
}
