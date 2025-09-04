// src/app/employee/employee.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee.model';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  employees: Employee[] = [];
  employee: Employee = { id: 0, department: '', name: '', salary: 0 };
  isEdit: boolean = false;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: (data: Employee[]) => this.employees = data,
      error: (err: any) => console.error("Error fetching employees:", err)
    });
  }

  saveEmployee() {
    if (!this.employee.name || !this.employee.department || this.employee.salary <= 0) {
      alert("Please fill all fields correctly!");
      return;
    }

    if (this.isEdit) {
      this.employeeService.updateEmployee(this.employee).subscribe({
        next: (updatedEmp: Employee) => {
          this.loadEmployees();
          this.resetForm();
        },
        error: (err: any) => console.error("Update failed:", err)
      });
    } else {
      this.employeeService.createEmployee(this.employee).subscribe({
        next: (newEmp: Employee) => {
          this.employees.push(newEmp);
          this.resetForm();
        },
        error: (err: any) => console.error("Create failed:", err)
      });
    }
  }

  resetForm() {
    this.employee = { id: 0, name: '', department: '', salary: 0 };
    this.isEdit = false;
  }

  editEmployee(emp: Employee) {
    this.employee = { ...emp };
    this.isEdit = true;
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.employees = this.employees.filter(e => e.id !== id);
        if (this.employee.id === id) this.resetForm();
      },
      error: (err: any) => console.error("Delete failed:", err)
    });
  }

  trackById(index: number, emp: Employee) {
    return emp.id;
  }
}
