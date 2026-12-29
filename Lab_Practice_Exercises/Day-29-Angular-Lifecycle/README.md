# Day 29 - Angular Lifecycle Hooks

## All 8 Hooks Demonstrated (`LifecycleStudentComponent`)
1. `ngOnChanges` — tracks `@Input() departmentFilter` changes.
2. `ngOnInit` — loads student records and initializes a background timer.
3. `ngDoCheck` — custom change detection hook.
4. `ngAfterContentInit` — projected `<ng-content>` initialized.
5. `ngAfterContentChecked` — projected content checked.
6. `ngAfterViewInit` — component view initialized.
7. `ngAfterViewChecked` — component view checked.
8. `ngOnDestroy` — clears timer and releases resources on unmount.

All hook executions are logged both to DevTools Console and an on-screen execution log.

## Run & Build
```powershell
npm install
npm start
npm run build
```
