import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { TableComponent, TableColumn } from '../../Shared/table/table';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}

@Component({
  selector: 'app-table-test',
  standalone: true,
  imports: [CommonModule, TableComponent],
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
}
