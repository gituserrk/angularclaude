import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Employee } from '../models/employee.model';

export class EmployeeData implements InMemoryDbService {
  createDb() {
    const employees: Employee[] = [
      { id: 1, firstName: 'Alice', lastName: 'Johnson', email: 'alice.johnson@company.com', phone: '555-0101', department: 'Engineering', position: 'Senior Developer', salary: 95000, hireDate: '2020-03-15', status: 'Active' },
      { id: 2, firstName: 'Bob', lastName: 'Smith', email: 'bob.smith@company.com', phone: '555-0102', department: 'Marketing', position: 'Manager', salary: 82000, hireDate: '2019-07-22', status: 'Active' },
      { id: 3, firstName: 'Carol', lastName: 'Davis', email: 'carol.davis@company.com', phone: '555-0103', department: 'HR', position: 'Coordinator', salary: 68000, hireDate: '2021-01-10', status: 'Active' },
      { id: 4, firstName: 'David', lastName: 'Wilson', email: 'david.wilson@company.com', phone: '555-0104', department: 'Finance', position: 'Analyst', salary: 75000, hireDate: '2018-11-05', status: 'Inactive' },
      { id: 5, firstName: 'Emma', lastName: 'Brown', email: 'emma.brown@company.com', phone: '555-0105', department: 'Engineering', position: 'Developer', salary: 85000, hireDate: '2022-06-20', status: 'Active' },
      { id: 6, firstName: 'Frank', lastName: 'Garcia', email: 'frank.garcia@company.com', phone: '555-0106', department: 'Sales', position: 'Manager', salary: 88000, hireDate: '2021-09-14', status: 'Active' },
      { id: 7, firstName: 'Grace', lastName: 'Martinez', email: 'grace.martinez@company.com', phone: '555-0107', department: 'Legal', position: 'Analyst', salary: 92000, hireDate: '2020-12-01', status: 'Active' },
      { id: 8, firstName: 'Henry', lastName: 'Lee', email: 'henry.lee@company.com', phone: '555-0108', department: 'Operations', position: 'Director', salary: 120000, hireDate: '2017-04-10', status: 'Active' },
    ];
    return { employees };
  }
}
