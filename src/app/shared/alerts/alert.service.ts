import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

import { AlertMessage } from './alert-message.model';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly messages = new Subject<AlertMessage>();
  readonly alert = this.messages.asObservable();
  success(message: string, icon: AlertMessage['icon']): void {
    const alert: AlertMessage = {
      level: 'success',
      message,
      icon,
      length: 4000,
    };
    this.sendMessage(alert);
  }

  sendMessage(message: AlertMessage) {
    this.messages.next(message);
  }

  dismissMessage() {
    this.messages.next({ message: '', level: 'dismiss' });
  }
}
