import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {LoadingService} from '../../services/loading.service';

@Component({
  selector: 'app-loading',
  imports: [CommonModule],
  templateUrl: './loading.html',
  styleUrls: ['./loading.scss'],
  standalone:true
})
export class LoadingComponent {
  private readonly loadingService = inject(LoadingService);
   loading$ = this.loadingService.loading$;
}
