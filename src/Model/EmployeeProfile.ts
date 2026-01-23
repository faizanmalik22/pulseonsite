export interface EmployeeProfile {
  employeeName: string;
  employeeCode: string;
  project: string;
  designation: string;
  reportingManager: string;
  probationStatus: 'InProgress' | 'Confirmed';
  probationDueDate?: string; // optional for confirmed employees
}
