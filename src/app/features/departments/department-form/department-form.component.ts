import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-form',
  imports: [FormsModule],
  templateUrl: './department-form.component.html',
  styleUrl: './department-form.component.scss'
})
export class DepartmentFormComponent {
  // model مربوط بالـ input
  department = {
    name: ''
  };

  // حفظ البيانات
  save() {
    if (!this.department.name.trim()) {
      alert('Name is required');
      return;
    }

    console.log('Saved Department:', this.department);

    // reset الفورم بعد الحفظ
    this.department = { name: '' };
  }
}
