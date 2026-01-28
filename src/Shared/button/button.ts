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
  @Input() set type(value: ButtonSeverity) {
    this.severity.set(value);
  }

  // signals
  label = signal('Your Text Here');
  severity = signal<ButtonSeverity>('primary');
}

/** PrimeNG-safe severity type */
export type ButtonSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'danger'
  | 'help';
