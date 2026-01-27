import { AttendanceStatus } from '../Enum/AttendanceStatus.enum';

export interface EmployeeAttendance {
  employeeName: string;
  employeeCode: string;
  attendanceDate: string;   // yyyy-MM-dd
  attendanceStatus: AttendanceStatus;
  workFromHome: boolean;
  remark?: string;
}
