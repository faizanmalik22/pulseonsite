import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { TableComponent, TableColumn } from '../../Shared/table/table';

@Component({
  selector: 'app-table-test',
  standalone: true,
  imports: [CommonModule, HttpClientModule, TableComponent],
  templateUrl: './table-test.html'
})
export class TableTest implements OnInit {

  attendanceData: any[] = [];

  columns: TableColumn[] = [
    { field: 'employeeName', header: 'Employee Name' },
    { field: 'employeeCode', header: 'Code' },
    { field: 'attendanceDate', header: 'Date' },
    { field: 'attendanceStatus', header: 'Status' },
    { field: 'workFromHome', header: 'WFH' },
    { field: 'remark', header: 'Remark' }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any[]>('SampleJson/AttendanceStatus.json')
      .subscribe(data => {
        this.attendanceData = data;
      });
  }
}
