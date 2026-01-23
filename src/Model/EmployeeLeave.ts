export interface EmployeeLeave {
  employeeName: string;
  employeeCode: string;
  leaveType: string;
  subType?: string;
  startDate: string;        // ISO or dd-MM-yyyy
  endDate: string;
  applicationDate: string;
  isApproved: boolean;
}
