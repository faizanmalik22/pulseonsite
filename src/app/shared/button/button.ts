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

  @Input() set size(value: ButtonSize) {
    this.buttonSize.set(value);
  }
  // signals
  label = signal('Your Text Here');
  severity = signal<ButtonSeverity>('primary');
  buttonSize = signal<ButtonSize>('xs');
  
  sizeClass() {
    return {
      xs: 'p-button-xs',
      small: 'p-button-sm',
      normal: '',
      large: 'p-button-lg'
    }[this.buttonSize()];
  }
}


/** PrimeNG-safe severity type */
export type ButtonSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'danger'
  | 'help';
  
  export type ButtonSize = 'xs' | 'small' | 'normal' | 'large';

  //use this line to customise button
  //<app-button text="Save" type="success" size="xs"></app-button>
