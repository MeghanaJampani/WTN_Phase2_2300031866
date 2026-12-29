import { Component } from '@angular/core';
import { LifecycleStudentComponent } from './lifecycle-student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LifecycleStudentComponent],
  template: `
    <main class="container">
      <h1 style="margin: 0">Day 29 — All 8 Angular Lifecycle Hooks</h1>

      <section class="card">
        <button (click)="changeFilter()">Change &#64;Input Filter ({{ filter }})</button>
        <button class="secondary" (click)="isVisible = !isVisible">
          {{ isVisible ? 'Destroy Child Component' : 'Mount Child Component' }}
        </button>
        <button class="secondary" (click)="logs = []">Clear Log</button>
      </section>

      @if (isVisible) {
        <app-lifecycle-student [departmentFilter]="filter" (logEvent)="appendLog($event)">
          <p style="font-size: 0.88rem; color: #64748b">Projected content (triggers AfterContentInit / AfterContentChecked)</p>
        </app-lifecycle-student>
      }

      <section class="card">
        <h3 style="margin-top: 0">Lifecycle Execution Log ({{ logs.length }} events)</h3>
        <div class="log-box">
          @for (entry of logs; track $index) {
            <div>{{ entry }}</div>
          }
        </div>
      </section>
    </main>
  `,
})
export class AppComponent {
  isVisible = true;
  filter = 'ALL';
  logs: string[] = [];
  private filters = ['ALL', 'CSE', 'ECE', 'IT'];
  private idx = 0;

  changeFilter(): void {
    this.idx = (this.idx + 1) % this.filters.length;
    this.filter = this.filters[this.idx];
  }

  appendLog(message: string): void {
    // Guard against infinite change-detection loops from check hooks updating the template
    if (this.logs.length >= 40) {
      return;
    }
    this.logs.push(message);
  }
}
