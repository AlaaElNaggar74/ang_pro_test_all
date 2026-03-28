// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
// import Swal from 'sweetalert2';

// @Component({
//   selector: 'app-department-list',
//   imports: [RouterLink, CommonModule],
//   templateUrl: './department-list.component.html',
//   styleUrl: './department-list.component.scss',
// })
// export class DepartmentListComponent {
//   departments = [
//     { id: 1, name: 'HR' },
//     { id: 2, name: 'IT' },
//   ];

//   delete(id: number) {
//     this.departments = this.departments.filter((d) => d.id !== id);
//   }
// }

// department-list.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

import {
  DepartmentService,
  Department,
} from './../../../Services/Departments/DepartmentService.service';
import { SweetAlertService } from '../../../Services/Sweetalert2/SweetAlertService.service';

@Component({
  selector: 'app-department-list',
  imports: [RouterLink, CommonModule],
  templateUrl: './department-list.component.html',
  styleUrl: './department-list.component.scss',
})
export class DepartmentListComponent implements OnInit {
  departments: Department[] = [];
  loading = false;
  error: string = '';

  constructor(
    private departmentService: DepartmentService,
    private sweetAlert: SweetAlertService,
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.loading = true;
    this.error = '';

    this.departmentService.getDepartments().subscribe({
      next: (response: any) => {
        if (response.succes) {
          this.departments = response;
          this.loading = false;
        } else {
        }
      },
      error: (err) => {
        this.error = err ? err.message : '';
        this.loading = false;
        this.sweetAlert.error('Error', this.error, 8000);
        // this.sweetAlert.errorAnimation('Error', this.error, 8000);
      },
    });
  }

  async delete(department: Department) {
    // this.departments = this.departments.filter((d) => d.id !== id);

    const result = await this.sweetAlert.deleteConfirmation(
      `"${department.name}"`,
      'Delete Department',
      'Yes, delete it!',
    );

    if (result.isConfirmed) {
      this.departments = this.departments.filter((d) => d.id !== department.id);
    }
  }
  refresh(): void {
    this.loadDepartments();
  }

  // Test methods
  async showSuccess() {
    await this.sweetAlert.success(
      'Success!',
      'Operation completed successfully.',
    );
  }

  async showError() {
    await this.sweetAlert.error(
      'Error!',
      'Something went wrong. Please try again.',
    );
  }

  async showWarning() {
    await this.sweetAlert.warning(
      'Warning!',
      'Please check your input before proceeding.',
    );
  }

  async showInfo() {
    await this.sweetAlert.info(
      'Information',
      'This is some important information.',
    );
  }

  async showToast() {
    await this.sweetAlert.toast('File saved successfully!', 'success', 3000);
  }
}
