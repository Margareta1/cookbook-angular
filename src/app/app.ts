import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {AlertComponent} from './components/alert/alert';
import {LoadingComponent} from './components/loading/loading';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AlertComponent, LoadingComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
