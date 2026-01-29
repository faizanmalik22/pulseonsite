import { Component, Input, OnInit, Signal, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule, Table } from 'primeng/table';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  type?: 'text' | 'date' | 'boolean';
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  @ViewChild('table') table!: Table;

  /** Signals from parent */
  @Input({ required: true }) data!: Signal<any[]>;
  @Input() rows!: Signal<number>;

  /** Normal inputs */
  @Input() columns: TableColumn[] = [];
  @Input() rowsPerPageOptions = [5, 10, 20, 50];
  @Input() globalFilterFields: string[] = [];

  filterGlobal(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.table.filterGlobal(value, 'contains');
  }
}
