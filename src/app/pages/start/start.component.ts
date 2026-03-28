import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-start',
  imports: [RouterModule], // ✅ Add RouterModule for routerLink
  templateUrl: './start.component.html',
  styleUrl: './start.component.scss'
})
export class StartComponent {
  title = 'ang_pro_test_all';

}
