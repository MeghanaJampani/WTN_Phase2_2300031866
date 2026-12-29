import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <h1 style="margin: 0">Student Management System — Angular 19</h1>
      <p style="margin: 4px 0 0; opacity: 0.9">Day 25: Angular CLI Setup & Core Components</p>
    </header>
  `,
})
export class HeaderComponent {}
