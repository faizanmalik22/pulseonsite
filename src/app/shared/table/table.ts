import { Component, Input, ViewChild, signal, Signal, computed } from '@angular/core';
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
  sortField?: string;
  width?: string;
  minWidth?: string;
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
  @Input() rowsPerPageOptions = [2, 5, 10, 20, 50];
  @Input() globalFilterFields: string[] = [];
  @Input() emptyMessage: string = 'No data available';
  @Input() showNumberOfRowsSelection = true;

  currentRows = signal<number>(5);
  currentPage = signal<number>(0);

  ngOnInit() {
    if (this.paginator && this.rows) {
      this.currentRows.set(this.rows());
    }
  }

  onRowsChange(event: Event) {
    const value = +(event.target as HTMLSelectElement).value;
    this.currentRows.set(value);
    this.currentPage.set(0);
    this.table.first = 0;
  }

  getTotalPages(): number {
    return Math.ceil((this.data()?.length ?? 0) / this.currentRows());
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
    if (!this.canGoPrevious()) return;
    this.currentPage.update((p) => p - 1);
    this.table.first = this.currentPage() * this.currentRows();
  }

  handleNext() {
    if (!this.canGoNext()) return;
    this.currentPage.update((p) => p + 1);
    this.table.first = this.currentPage() * this.currentRows();
  }

  goToPageNumber(page: number) {
    this.currentPage.set(page - 1);
    this.table.first = (page - 1) * this.currentRows();
  }

  filterGlobal(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.table.filterGlobal(value, 'contains');
  }

  paginatedPages = computed<(number | string)[]>(() => {
    const totalPages = this.getTotalPages();
    const current = this.getCurrentPageNumber();

    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | string)[] = [];

    pages.push(1); // first page always

    let start = Math.max(2, current - 2);
    let end = start + 3;

    if (end >= totalPages) {
      end = totalPages - 1;
      start = end - 3;
    }

    if (start > 2) {
      pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push('...');
    }

    pages.push(totalPages); // last page always

    return pages;
  });
}
