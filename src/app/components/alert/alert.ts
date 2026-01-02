import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AlertService} from '../../services/alert.service';

@Component({
  selector: 'app-alert',
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrls: ['./alert.scss'],
  standalone:true
})
export class AlertComponent {
  private readonly alertService = inject(AlertService);
  alert$ = this.alertService.alert$;

  close(): void {
    this.alertService.clear();
  }
}
