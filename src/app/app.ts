import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from '../Shared/card/Card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pulseonsite');
}
