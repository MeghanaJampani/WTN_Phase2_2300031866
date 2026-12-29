import { createContext, useContext, useState } from 'react';

const INITIAL_STUDENTS = [
  { id: 1, rollNumber: 'CS2024001', name: 'Aarav Sharma', department: 'Computer Science', year: 3, gpa: 8.9 },
  { id: 2, rollNumber: 'EC2024002', name: 'Diya Patel', department: 'Electronics', year: 2, gpa: 9.1 },
  { id: 3, rollNumber: 'IT2024003', name: 'Ananya Iyer', department: 'Information Technology', year: 4, gpa: 9.3 },
];

const INITIAL_COURSES = [
  { code: 'CS301', title: 'Spring Boot Microservices', credits: 4, instructor: 'Prof. Arjun Kumar' },
  { code: 'CS302', title: 'React & State Management', credits: 3, instructor: 'Prof. Meena Iyer' },
  { code: 'IT305', title: 'Cloud Native Architecture', credits: 4, instructor: 'Prof. Neha Gupta' },
];

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students] = useState(INITIAL_STUDENTS);
  const [courses] = useState(INITIAL_COURSES);
  const [enrolledCodes, setEnrolledCodes] = useState(['CS301']);

  const toggleEnroll = (code) => {
    setEnrolledCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <StudentContext.Provider value={{ students, courses, enrolledCodes, toggleEnroll }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudents must be used inside StudentProvider');
  return ctx;
}
