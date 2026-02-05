import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../shared/table/table';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/card/card';

interface HolidaysResponse {
  holidays: any[];
}

@Component({
  selector: 'app-holidays',
  imports: [CommonModule, TableComponent, Card],
  templateUrl: './holidays.html',
  styleUrl: './holidays.css',
})
export class Holidays {
  private http = inject(HttpClient);

  holidayData = signal<any[]>([]);

  holidayColumns: TableColumn[] = [
    { field: 'type', header: 'Holiday Type', sortable: false },
    { field: 'name', header: 'Holiday Name', sortable: false },
    { field: 'weekday', header: 'Week Day', sortable: false },
    {
      field: 'date',
      header: 'Date',
      type: 'date',
      sortable: false,
      dateFormat: 'dd-MM-yyyy',
    },
  ];

  ngOnInit() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.http.get<HolidaysResponse>('SampleJson/HolidayList.json').subscribe({
      next: (res) => {
        const transformed = (res.holidays ?? [])
          .map((h) => ({
            ...h,
            date: new Date(h.date),
          }))
          .filter((h) => {
            const holidayDate = new Date(h.date);
            holidayDate.setHours(0, 0, 0, 0);
            return holidayDate >= today;
          });

        this.holidayData.set(transformed);
      },
      error: (err) => console.error('Holiday API error', err),
    });
  }
}
