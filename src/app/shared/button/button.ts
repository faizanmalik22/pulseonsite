import { Component, Input, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-button',
  imports: [ButtonModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {

  // label input
  @Input() set text(value: string) {
    this.label.set(value);
  }

  // severity input
  @Input() set color(value: ButtonSeverity) {
    this.severity.set(value);
  }

  // signals
  label = signal('Default Button');
  severity = signal<ButtonSeverity>('primary');
}

/** PrimeNG-safe severity type */
export type ButtonSeverity =
  | 'primary'   //dull green
  | 'secondary' //lightest grey
  | 'success'   //bright green
  | 'info'      //blue
  | 'warn'      //orange
  | 'danger'    //red
  | 'help';     //purple
  
  //use this line to customise button
  //<app-button (click)="your-function-name()" text="Your-text-here" color="success"></app-button>
