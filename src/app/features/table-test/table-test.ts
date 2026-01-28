import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { TableComponent, TableColumn } from '../../Shared/table/table';
import { FormsModule } from '@angular/forms';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}

@Component({
  selector: 'app-table-test',
  standalone: true,
  imports: [CommonModule, TableComponent, FormsModule],
  templateUrl: './table-test.html',
})
export class TableTest implements OnInit {
  attendanceData = signal<any[]>([]);

  columns: TableColumn[] = [
    { field: 'employeeName', header: 'Employee Name' },
    { field: 'employeeCode', header: 'Code' },
    { field: 'attendanceDate', header: 'Date' },
    { field: 'attendanceStatus', header: 'Status' },
    { field: 'workFromHome', header: 'WFH' },
    { field: 'remark', header: 'Remark' },
  ];

  // dropdown actions
  rowsPerPageOptions = [5, 10, 20, 50];
  selectedRowsPerPage = 5;

  currentPage = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      next: (response) => {
        this.attendanceData.set(response.data ?? []);
      },
      error: (error) => {
        console.error('Error fetching attendance data:', error);
      },
    });
  }

  // Compute the paged data based on selectedRowsPerPage & currentPage
  get pagedData() {
    const start = this.currentPage * this.selectedRowsPerPage;
    const end = start + this.selectedRowsPerPage;
    return this.attendanceData().slice(start, end);
  }

  // Handle page change buttons
  nextPage() {
    if ((this.currentPage + 1) * this.selectedRowsPerPage < this.attendanceData().length) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  // Reset to first page when rows per page changes
  onRowsPerPageChange() {
    this.currentPage = 0;
  }
}
