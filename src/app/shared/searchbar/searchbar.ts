import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
 
@Component({
  selector: 'app-searchbar',
  imports: [CommonModule, FormsModule, MultiSelectModule],
  template: `
<p-multiselect
      [options]="options"
      [(ngModel)]="value"
      (ngModelChange)="valueChange.emit($event)"
      [optionLabel]="optionLabel"
      [optionValue]="optionValue"
      [placeholder]="placeholder"
      [selectionLimit]="multiple ? undefined : 1"
      [maxSelectedLabels]="0"
      class="w-full md:w-80">
</p-multiselect>
  `
})
export class Searchbar {
  @Input() options: any[] = [];
  @Input() optionLabel!: string;
  @Input() optionValue!: string;
  @Input() placeholder = 'Select';
  @Input() multiple = false;
  @Input() value: any;
  @Output() valueChange = new EventEmitter<any>();
}