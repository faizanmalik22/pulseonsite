import { Component, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule, Table } from 'primeng/table';
import { SortEvent } from 'primeng/api';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean; // to check if sortable is true or false in the table
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() rowsPerPage = 10;

  @ViewChild('dt') dt!: Table;

  private initialValue: any[] = [];
  isSorted: boolean | null = null;

  ngOnChanges() {
    this.initialValue = [...this.data];
  }

  customSort(event: SortEvent) {
    if (!event.data || !event.field) {
      return;
    }

    if (this.isSorted === null) {
      this.isSorted = true;
      this.sortTableData(event);
    } else if (this.isSorted === true) {
      this.isSorted = false;
      this.sortTableData(event);
    } else {
      this.isSorted = null;
      this.data = [...this.initialValue];
      this.dt.reset();
    }
  }

  private sortTableData(event: SortEvent) {
    if (!event.data || !event.field) {
      return;
    }

    event.data.sort((a: any, b: any) => {
      const value1 = a[event.field!];
      const value2 = b[event.field!];

      let result = 0;

      if (value1 == null && value2 != null) result = -1;
      else if (value1 != null && value2 == null) result = 1;
      else if (value1 == null && value2 == null) result = 0;
      else if (typeof value1 === 'string' && typeof value2 === 'string')
        result = value1.localeCompare(value2);
      else result = value1 < value2 ? -1 : value1 > value2 ? 1 : 0;

      return event.order! * result;
    });
  }
}
