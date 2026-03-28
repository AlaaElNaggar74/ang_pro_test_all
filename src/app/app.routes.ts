import { Routes } from '@angular/router';
import { DepartmentFormComponent } from './features/departments/department-form/department-form.component';
import { DepartmentListComponent } from './features/departments/department-list/department-list.component';
import { EmployeeFormComponent } from './features/employees/employee-form/employee-form.component';
import { EmployeeListComponent } from './features/employees/employee-list/employee-list.component';
import { AdminComponent } from './pages/admin/admin.component';
import { StartComponent } from './pages/start/start.component';
import { UserComponent } from './pages/user/user.component';

export const routes: Routes = [
  { path: '', component: StartComponent },

  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { path: '', redirectTo: 'departments', pathMatch: 'full' }, // 👈 مهم

      { path: 'departments', component: DepartmentListComponent },
      { path: 'departments/add', component: DepartmentFormComponent },
      { path: 'departments/edit/:id', component: DepartmentFormComponent },

      { path: 'employees', component: EmployeeListComponent },
      { path: 'employees/add', component: EmployeeFormComponent },
      { path: 'employees/edit/:id', component: EmployeeFormComponent },
    ],
  },

  {
    path: 'user',
    component: UserComponent,
    children: [
      { path: '', redirectTo: 'departments', pathMatch: 'full' }, // 👈 مهم

      { path: 'departments', component: DepartmentListComponent },
      { path: 'employees', component: EmployeeListComponent },
    ],
  },
];
