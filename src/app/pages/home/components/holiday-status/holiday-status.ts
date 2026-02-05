import { Component, signal, computed } from '@angular/core';

type DayStatus = 'WEEKEND' | 'HOLIDAY' | 'WORKING';

interface Holiday {
  name: string;
  date: string; // YYYY-MM-DD
  type: string;
  weekday: string;
}

@Component({
  selector: 'app-holiday-status',
  templateUrl: './holiday-status.html',
  styleUrl: './holiday-status.css',
  imports: []
})
export class HolidayStatus {

  private holidays = signal<Holiday[]>([]);
  private today = new Date();

  // -------- helpers --------
  private todayStr = this.formatDate(this.today);

  // Weekend check (highest priority)
  private isWeekend = computed(() => {
    const day = this.today.getDay(); // 0 = Sun, 6 = Sat
    return day === 0 || day === 6;
  });

  // Holiday check
  private todayHoliday = computed(() => {
    return this.holidays().find(h => h.date === this.todayStr) ?? null;
  });

  // Final status with priority
  status = computed<DayStatus>(() => {
    if (this.isWeekend()) return 'WEEKEND';
    if (this.todayHoliday()) return 'HOLIDAY';
    return 'WORKING';
  });

  // UI config (single source of truth for template)
  uiConfig = computed(() => {
    switch (this.status()) {
      case 'WEEKEND':
        return {
          text: 'Today is a Weekend',
          colorClass: 'text-red',
          icon: '/img/holiday-bank.svg'
        };

      case 'HOLIDAY':
        return {
          text: 'Today is a Holiday in India',
          colorClass: 'text-yellow',
          icon: '/img/holiday-bank.svg'
        };

      default:
        return {
          text: 'Today is a Working day in India',
          colorClass: 'text-green',
          icon: '/img/work.svg'
        };
    }
  });

  constructor() {
    this.loadHolidayData();
  }

  // -------- data loading --------
  private async loadHolidayData() {
    const response = await fetch('/SampleJson/HolidayList.json');
    const json = await response.json();
    this.holidays.set(json.holidays ?? []);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
