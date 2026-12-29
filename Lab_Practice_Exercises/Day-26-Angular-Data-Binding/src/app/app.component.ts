import { Component } from '@angular/core';
import { StudentComponent } from './student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <main class="container">
      <h1 style="margin: 0">Day 26 — Angular Data Binding & Student Profile</h1>
      <app-student />
    </main>
  `,
})
export class AppComponent {}
