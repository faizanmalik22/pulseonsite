import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Layout } from './shared/layout/layout';
// import { TableComponent } from './shared/table/table';
import { Attendance } from './pages/attendance/attendance';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, Attendance],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pulseonsite');
}
