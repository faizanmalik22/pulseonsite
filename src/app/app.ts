import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TableTest } from './features/table-test/table-test';

@Component({
  standalone:true,
  selector: 'app-root',
  imports: [RouterOutlet, TableTest],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pulseonsite');
}
