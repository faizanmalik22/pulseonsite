import { Component, Input, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule, Table } from 'primeng/table';
import { HttpClient } from '@angular/common/http';

interface AttendanceRecord {
  totalRecords: number;
  data: any[];
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class TableComponent implements OnInit {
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
