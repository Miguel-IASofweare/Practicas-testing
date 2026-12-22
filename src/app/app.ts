import { Component, signal } from '@angular/core';
import { InsuranceS } from './insurance-s/insurance-s';

@Component({
  imports: [InsuranceS],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-proyecto-angular');
}
