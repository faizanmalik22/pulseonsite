import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/Card';

interface SpomResponse {
  nominations: any[];
}

@Component({
  selector: 'app-spom',
  imports: [CommonModule, TableComponent, Card],
  templateUrl: './spom.html',
  styleUrl: './spom.css',
})
export class Spom {
  private http = inject(HttpClient);

  spomData = signal<any[]>([]);
  rows = signal(5);

  spomColumns: TableColumn[] = [
    {
      field: 'employeeDisplay',
      header: 'Employee Name',
      sortable: true,
    },
    {
      field: 'month',
      header: 'Month',
      sortable: true,
    },
    {
      field: 'year',
      header: 'Year',
      sortable: true,
    },
    {
      field: 'citation',
      header: 'Opening Citation',
      sortable: true,
    },
    {
      field: 'nominatedBy',
      header: 'Nominated By',
      sortable: true,
    },
  ];

  ngOnInit() {
    this.http.get<SpomResponse>('SampleJson/SpomNomination.json').subscribe({
      next: (res) => {
        const transformed = (res.nominations ?? []).map((n) => ({
          ...n,
          employeeDisplay: `${n.employee} (${n.employeeCode})`,
        }));
        this.spomData.set(transformed);
      },
      error: (err) => console.error(err),
    });
  }
}
