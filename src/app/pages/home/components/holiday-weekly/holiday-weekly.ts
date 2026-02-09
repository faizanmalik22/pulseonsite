import { Component, signal, OnInit } from '@angular/core';
import { Holiday } from '../../../../../Model/Holiday';
import HolidayList from '../../../../../../public/SampleJson/HolidayList.json';
import { TableColumn, TableComponent } from '../../../../shared/table/table';

@Component({
  selector: 'app-holiday-weekly',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './holiday-weekly.html',
  styleUrl: './holiday-weekly.css',
})
export class HolidayWeekly implements OnInit {


  weeklyHolidays = signal<Holiday[]>([]);


  columns: TableColumn[] = [
    {
      field: 'date',
      header: 'Date',
      type: 'date',
      dateFormat: 'dd-MM-yyyy',
      sortable: false
    },
    {
      field: 'name',
      header: 'Holiday',
      sortable: false
    }
  ];

  ngOnInit(): void {
    const result = this.getThisWeekHolidays(HolidayList.holidays);
    this.weeklyHolidays.set(result);
  }


   // Returns holidays for the current calendar week (Monday → Sunday)

  getThisWeekHolidays(holidays: Holiday[]): Holiday[] {

    // 1. Take today's date and normalize time
    const today = new Date();  
    today.setHours(0, 0, 0, 0);
    
    // 2. Get day of week (0=Sun, 1=Mon, ..., 6=Sat)
    const dayOfWeek = today.getDay();

    // 3. Calculate Monday of current week
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() + diffToMonday);

    // 4. Calculate Sunday of current week
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    // 5. Filter holidays within Monday–Sunday
    return holidays.filter(h => {
      const holidayDate = new Date(h.date);
      holidayDate.setHours(0, 0, 0, 0);

      return holidayDate >= weekStart && holidayDate <= weekEnd;
    });
  }
}

