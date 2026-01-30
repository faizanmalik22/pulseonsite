export interface Holiday {
  id?: number;
  type: string;
  name: string;
  weekDay: string; // We will calculate this automatically!
  date: string;
}