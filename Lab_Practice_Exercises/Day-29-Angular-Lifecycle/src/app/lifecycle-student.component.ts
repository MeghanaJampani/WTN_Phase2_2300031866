import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-student',
  standalone: true,
  template: `
    <section class="card">
      <h2 style="margin-top: 0">Tracked Student Component (All 8 Lifecycle Hooks)</h2>
      <p><strong>Selected Department Filter:</strong> {{ departmentFilter }}</p>
      <ul>
        @for (s of students; track s) {
          <li>{{ s }}</li>
        }
      </ul>
      <ng-content></ng-content>
    </section>
  `,
})
export class LifecycleStudentComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() departmentFilter = 'ALL';
  @Output() logEvent = new EventEmitter<string>();

  students: string[] = [];
  private timerId?: ReturnType<typeof setInterval>;

  private record(hook: string): void {
    const line = `[${new Date().toLocaleTimeString()}] ${hook}`;
    console.log(line);
    this.logEvent.emit(line);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['departmentFilter'];
    if (change) {
      this.record(`1. ngOnChanges (previous="${change.previousValue}", current="${change.currentValue}")`);
    }
  }

  ngOnInit(): void {
    this.students = [
      'Aarav Sharma (CSE)',
      'Diya Patel (ECE)',
      'Ananya Iyer (IT)',
    ];
    this.record('2. ngOnInit — Loaded initial students & started cleanup timer');
    this.timerId = setInterval(() => {
      // Background polling simulation cleaned up in ngOnDestroy
    }, 30000);
  }

  ngDoCheck(): void {
    this.record('3. ngDoCheck');
  }

  ngAfterContentInit(): void {
    this.record('4. ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    this.record('5. ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    this.record('6. ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    this.record('7. ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
    this.record('8. ngOnDestroy — Cleared active timer & cleaned up resources');
  }
}
