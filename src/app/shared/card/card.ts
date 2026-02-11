import { Component, input } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-card',
  imports: [CardModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  title = input<string | null>(null);
  top = input<boolean>(false);
  bordered = input<boolean>(true);
}
