import { AttendanceStatus } from '../Enum/AttendanceStatus.enum';

export interface EmployeeAttendance {
  employeeName: string;
  employeeCode: string;
  attendanceDate: string;   // yyyy-MM-dd
  day: string;              // Monday, Tuesday...
  attendanceStatus: AttendanceStatus;
  workFromHome: boolean;
  remark?: string;
}
