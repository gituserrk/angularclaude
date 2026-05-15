export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string;
  status: 'Active' | 'Inactive';
}

export const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Legal'];
export const POSITIONS = ['Director', 'Manager', 'Senior Developer', 'Developer', 'Designer', 'Analyst', 'Coordinator'];
