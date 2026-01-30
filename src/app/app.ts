import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './shared/card/Card';
<<<<<<< Updated upstream
=======
import { Navbar } from './shared/navbar/navbar';
>>>>>>> Stashed changes

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pulseonsite');
}
