import { Component, Input, ViewChild, signal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule, Table } from 'primeng/table';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  type?: 'text' | 'date' | 'boolean' | 'image';
  imageMap?: Record<string, string>;
  dateFormat?: string;
  showDay?: boolean;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent {
  ptTable = {
    thead: { class: 'my-header' },
    bodyRow: { class: 'my-row' },
    bodyCell: { class: 'my-cell' },
  };

  @ViewChild('table') table!: Table;

  /** Signals from parent */
  @Input({ required: true }) data!: Signal<any[]>;
  @Input() rows?: Signal<number>;
  @Input() paginator = true;

  /** Normal inputs */
  @Input() columns: TableColumn[] = [];
  @Input() rowsPerPageOptions = [5, 10, 20, 50];
  @Input() globalFilterFields: string[] = [];
  @Input() emptyMessage: string = 'No data available';
  @Input() showNumberOfRowsSelection: boolean = true;

  currentRows = signal<number>(5);
  currentPage = signal<number>(0);

  ngOnInit() {
    if (this.paginator && this.rows) {
      this.currentRows.set(this.rows());
    }
  }

  onRowsChange(event: any) {
    const newValue = parseInt(event.target.value, 10);
    this.currentRows.set(newValue);
    this.currentPage.set(0);
    if (this.table) {
      this.table.first = 0;
    }
  }

  getTotalPages(): number {
    const total = this.data()?.length ?? 0;
    return Math.ceil(total / this.currentRows());
  }

  getAllPages(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.getTotalPages(); i++) {
      pages.push(i);
    }
    return pages;
  }

  getCurrentPageNumber(): number {
    return this.currentPage() + 1;
  }

  canGoPrevious(): boolean {
    return this.currentPage() > 0;
  }

  canGoNext(): boolean {
    return this.currentPage() < this.getTotalPages() - 1;
  }

  handlePrevious() {
    if (this.canGoPrevious()) {
      this.currentPage.set(this.currentPage() - 1);
      if (this.table) {
        this.table.first = this.currentPage() * this.currentRows();
      }
    }
  }

  handleNext() {
    if (this.canGoNext()) {
      this.currentPage.set(this.currentPage() + 1);
      if (this.table) {
        this.table.first = this.currentPage() * this.currentRows();
      }
    }
  }

  goToPageNumber(pageNumber: number) {
    this.currentPage.set(pageNumber - 1);
    if (this.table) {
      this.table.first = (pageNumber - 1) * this.currentRows();
    }
  }

  filterGlobal(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.table.filterGlobal(value, 'contains');
  }
}
