import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TableTest } from './features/table-test/table-test';
import { Layout } from './shared/layout/layout';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, Layout, TableTest],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pulseonsite');
}
