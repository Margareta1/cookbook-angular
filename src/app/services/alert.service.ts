import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {AlertMessage} from '../model/alert';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertSubject = new BehaviorSubject<AlertMessage | null>(null);
  alert$ = this.alertSubject.asObservable();

  success(message: string): void {
    this.show({ type: 'success', text: message });
  }

  error(message: string): void {
    this.show({ type: 'error', text: message });
  }

  private show(alert: AlertMessage): void {
    this.alertSubject.next(alert);

    setTimeout(() => {
      this.clear();
    }, 4000);
  }

  clear(): void {
    this.alertSubject.next(null);
  }
}
