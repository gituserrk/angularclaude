import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { Employee, DEPARTMENTS, POSITIONS } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: false,
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  isEditMode = false;
  employeeId!: number;
  isLoading = false;
  isSaving = false;
  departments = DEPARTMENTS;
  positions = POSITIONS;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.employeeId = +id;
      this.loadEmployee(this.employeeId);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.required, Validators.pattern(/^[\d\-\+\(\)\s]+$/)]],
      department:['', Validators.required],
      position:  ['', Validators.required],
      salary:    [null, [Validators.required, Validators.min(0), Validators.max(10_000_000)]],
      hireDate:  ['', Validators.required],
      status:    ['Active', Validators.required]
    });
  }

  private loadEmployee(id: number): void {
    this.isLoading = true;
    this.employeeService.getEmployee(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (emp) => {
          this.form.patchValue(emp);
          this.isLoading = false;
        },
        error: () => {
          this.snackBar.open('Failed to load employee', 'Close', { duration: 3000 });
          this.router.navigate(['/employees']);
        }
      });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    if (this.isEditMode) {
      const updated: Employee = { id: this.employeeId, ...this.form.value };
      this.employeeService.updateEmployee(updated)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => this.handleSuccess('Employee updated successfully'),
          error: () => this.handleError('Failed to update employee')
        });
    } else {
      this.employeeService.createEmployee(this.form.value)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => this.handleSuccess('Employee added successfully'),
          error: () => this.handleError('Failed to add employee')
        });
    }
  }

  private handleSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['snack-success']
    });
    this.router.navigate(['/employees']);
  }

  private handleError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['snack-error']
    });
    this.isSaving = false;
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }

  getError(field: string): string {
    const ctrl = this.form.get(field);
    if (!ctrl || !ctrl.errors) return '';
    const e = ctrl.errors;
    if (e['required'])    return 'This field is required';
    if (e['minlength'])   return `Minimum ${e['minlength'].requiredLength} characters required`;
    if (e['maxlength'])   return `Maximum ${e['maxlength'].requiredLength} characters allowed`;
    if (e['email'])       return 'Enter a valid email address';
    if (e['min'])         return 'Value must be 0 or greater';
    if (e['pattern'])     return 'Invalid format';
    return 'Invalid value';
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }
}
