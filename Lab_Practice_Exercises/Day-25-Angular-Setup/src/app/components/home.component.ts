import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Welcome Home!</h2>
      <p>Your standalone Angular 19 workspace is configured and ready for development.</p>
      <ul>
        <li><strong>angular.json:</strong> Build & serve configuration for Angular CLI.</li>
        <li><strong>package.json:</strong> Dependencies and npm scripts (<code>start</code>, <code>build</code>).</li>
        <li><strong>tsconfig.json:</strong> Strict TypeScript compiler settings.</li>
        <li><strong>src/main.ts:</strong> Bootstraps <code>AppComponent</code>.</li>
      </ul>
    </section>
  `,
})
export class HomeComponent {}
