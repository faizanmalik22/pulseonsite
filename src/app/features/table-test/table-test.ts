import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}

@Component({
  selector: 'app-table-test',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, InputTextModule],
  templateUrl: './table-test.html',
})
export class TableTest implements OnInit {
  attendanceData = signal<any[]>([]);

  rowsPerPageOptions = [5, 10, 20, 50];

  // signal-based state
  rowsPerPage = signal(5);

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<AttendanceRecord>('SampleJson/AttendanceStatus.json').subscribe({
      next: (res) => this.attendanceData.set(res.data ?? []),
      error: (err) => console.error(err),
    });
  }
}
