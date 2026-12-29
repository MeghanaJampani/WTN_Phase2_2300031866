# Exercise 1: REST API Test Cases (Student Management System)

| Test ID | Endpoint | Method | Scenario | Payload / Params | Expected HTTP | Expected Result |
|---------|----------|--------|----------|------------------|---------------|-----------------|
| TC-01 | `/api/students` | GET | Fetch all students | None | 200 OK | JSON array of student objects |
| TC-02 | `/api/students?department=CSE` | GET | Filter by department | `department=CSE` | 200 OK | Only CSE students returned |
| TC-03 | `/api/students/1` | GET | Fetch existing student | `id=1` | 200 OK | Matching student object |
| TC-04 | `/api/students/999` | GET | Fetch missing student | `id=999` | 404 Not Found | Structured `ErrorResponse` JSON |
| TC-05 | `/api/students/abc` | GET | Invalid ID type | `id=abc` | 400 Bad Request | Type mismatch error message |
| TC-06 | `/api/students` | POST | Create valid student | Valid JSON | 201 Created | Created object + `Location` header |
| TC-07 | `/api/students` | POST | Missing/invalid email | `email: "bad"` | 400 Bad Request | `fieldErrors.email` present |
| TC-08 | `/api/students` | POST | GPA out of bounds | `gpa: 12.5` | 400 Bad Request | `fieldErrors.gpa` present |
| TC-09 | `/api/students` | POST | Duplicate email | Existing email | 409 Conflict | Duplicate email error |
| TC-10 | `/api/students/1` | PUT | Update student | Valid JSON | 200 OK | Updated fields persisted |
| TC-11 | `/api/students/1` | DELETE | Delete existing student | `id=1` | 204 No Content | Empty body; subsequent GET -> 404 |
| TC-12 | `/api/students/999` | DELETE | Delete missing student | `id=999` | 404 Not Found | Not found error JSON |
