import { Component, Input, Output, EventEmitter } from '@angular/core';
import { PaginatorModule } from 'primeng/paginator';

@Component({
  selector: 'app-paginator',
  standalone: true,
  imports: [PaginatorModule],
  templateUrl: './paginator.html',
  styleUrl: './paginator.css',
})
export class Paginator {
  @Input() totalRecords: number = 0;
  @Input() rows: number = 10;
  @Input() pageLinkSize: number = 5;
  @Output() onPageChange = new EventEmitter<any>();

  first: number = 0;

  onPageChangeEvent(event: any) {
    this.first = event.first;
    this.onPageChange.emit(event);
  }
}
