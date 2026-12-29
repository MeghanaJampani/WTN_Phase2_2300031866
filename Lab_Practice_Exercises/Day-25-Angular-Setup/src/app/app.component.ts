import { Component } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { HomeComponent } from './components/home.component';
import { StudentComponent } from './components/student.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, StudentComponent, FooterComponent],
  template: `
    <app-header />
    <main class="container">
      <app-home />
      <app-student />
    </main>
    <app-footer />
  `,
})
export class AppComponent {}
