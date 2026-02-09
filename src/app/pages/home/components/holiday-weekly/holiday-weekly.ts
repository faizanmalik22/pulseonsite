import { Component, signal } from '@angular/core';
import { Holiday } from '../../../../../Model/Holiday';
import HolidayList from '../../../../../../public/SampleJson/HolidayList.json';
import { TableColumn, TableComponent } from '../../../../shared/table/table';


@Component({
  selector: 'app-holiday-weekly',
  imports: [TableComponent],
  templateUrl: './holiday-weekly.html',
  styleUrl: './holiday-weekly.css',
})
export class HolidayWeekly {

  weeklyHolidays = signal<Holiday[]>([]);  // Signal to hold weekly holidays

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

  // Lifecycle hook to initialize data
  ngOnInit(): void {
    this.weeklyHolidays.set(this.getThisWeekHolidays(HolidayList.holidays));
  }

  
  private getThisWeekHolidays(holidays: Holiday[]): Holiday[] {
    const today = new Date();  // For testing, set a fixed date (diwali date)
    today.setHours(0, 0, 0, 0);  // Normalize to midnight

    // Calculate the date 7 days from today
    const weekEnd = new Date(today);
    weekEnd.setDate(today.getDate() + 7);

    // Filter holidays that fall within this week
    return holidays.filter(h => {
      const holidayDate = new Date(h.date);  // changing format string to date
      return holidayDate >= today && holidayDate <= weekEnd;
    });
  }


}
