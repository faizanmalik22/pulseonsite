import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './header.html',
  styles: [],
})
export class Header {
  currentDate = signal(new Date());
  employeeName = signal('Girish Rawat');
}
