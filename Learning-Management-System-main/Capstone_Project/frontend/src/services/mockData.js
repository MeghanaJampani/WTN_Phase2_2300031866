/**
 * CLEARLY LABELED MOCK DATA — FOR STANDALONE FRONTEND DEVELOPMENT
 * ----------------------------------------------------------------
 * Replace or bypass this module by setting VITE_USE_MOCK=false and
 * pointing VITE_API_BASE_URL to your Spring Boot backend services.
 */

export const MOCK_DATA_NOTICE = 'Demo Mock Data (Local Browser Storage)';

export const MOCK_USERS = [
  {
    id: 'usr-student-1',
    name: 'Aarav Mehta',
    email: 'student@learnsphere.demo',
    password: 'Password123',
    role: 'STUDENT',
    status: 'ACTIVE',
    title: 'Full-Stack Learner',
    bio: 'Computer science undergraduate focused on web development and cloud fundamentals.',
    joinedAt: '2026-01-12',
  },
  {
    id: 'usr-student-2',
    name: 'Maya Patel',
    email: 'maya.patel@learnsphere.demo',
    password: 'Password123',
    role: 'STUDENT',
    status: 'ACTIVE',
    title: 'Data Analyst',
    bio: 'Transitioning into machine learning and analytics engineering.',
    joinedAt: '2026-02-04',
  },
  {
    id: 'usr-student-3',
    name: 'Liam O’Connor',
    email: 'liam.oconnor@learnsphere.demo',
    password: 'Password123',
    role: 'STUDENT',
    status: 'SUSPENDED',
    title: 'UI Designer',
    bio: 'Exploring frontend architecture and interactive prototypes.',
    joinedAt: '2026-02-19',
  },
  {
    id: 'usr-instructor-1',
    name: 'Dr. Priya Nair',
    email: 'instructor@learnsphere.demo',
    password: 'Password123',
    role: 'INSTRUCTOR',
    status: 'ACTIVE',
    title: 'Principal Software Architect',
    bio: '12+ years building distributed Spring Boot microservices and modern React web apps.',
    joinedAt: '2025-11-05',
  },
  {
    id: 'usr-instructor-2',
    name: 'Prof. Daniel Kim',
    email: 'daniel.kim@learnsphere.demo',
    password: 'Password123',
    role: 'INSTRUCTOR',
    status: 'ACTIVE',
    title: 'Staff Data Scientist',
    bio: 'Teaches applied statistics, Python pipelines, and accessible ML engineering.',
    joinedAt: '2025-12-01',
  },
  {
    id: 'usr-admin-1',
    name: 'Sofia Rodriguez',
    email: 'admin@learnsphere.demo',
    password: 'Password123',
    role: 'ADMIN',
    status: 'ACTIVE',
    title: 'Platform Administrator',
    bio: 'Oversees course quality, user governance, and LMS analytics.',
    joinedAt: '2025-10-01',
  },
];

export const MOCK_COURSES = [
  {
    id: 1,
    title: 'Spring Boot & Microservices Mastery',
    description:
      'Design, build, and deploy production-ready REST APIs with Spring Boot 3, JPA, JWT Security, Docker, and API Gateway patterns.',
    category: 'Backend',
    level: 'Intermediate',
    price: 0,
    duration: '14 hours',
    rating: 4.8,
    reviewCount: 142,
    enrolledCount: 684,
    status: 'PUBLISHED',
    instructorId: 'usr-instructor-1',
    instructorName: 'Dr. Priya Nair',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
    updatedAt: '2026-12-10',
    outcomes: [
      'Architect clean controller, service, and repository layers in Spring Boot',
      'Persist relational data using Spring Data JPA and MySQL',
      'Secure microservices with stateless JWT authentication',
      'Expose well-structured REST endpoints ready for React clients',
    ],
    materials: [
      {
        id: 'mat-1-1',
        module: 'Module 1: Foundations',
        title: 'Course Overview & Microservices Architecture',
        type: 'VIDEO',
        duration: '12 min',
        content:
          'Understand how the LearnSphere platform splits responsibilities across independent Spring Boot services (course, enrollment, auth, and assessment) connected behind an API gateway.',
        resourceName: 'architecture-diagram.pdf',
      },
      {
        id: 'mat-1-2',
        module: 'Module 1: Foundations',
        title: 'Setting Up Spring Data JPA & MySQL',
        type: 'READING',
        duration: '18 min',
        content:
          'Configure application.properties safely using environment variables like ${DB_PASSWORD}, enable Hibernate schema updates for development, and map entity classes cleanly.',
        resourceName: 'jpa-configuration-guide.md',
      },
      {
        id: 'mat-1-3',
        module: 'Module 2: REST APIs',
        title: 'Building RESTful Course Controllers',
        type: 'VIDEO',
        duration: '24 min',
        content:
          'Implement GET, POST, PUT, and DELETE endpoints with proper HTTP status codes, CORS configuration for http://localhost:5173, and clean DTO validation.',
        resourceName: 'controller-cheatsheet.pdf',
      },
      {
        id: 'mat-1-4',
        module: 'Module 2: REST APIs',
        title: 'Exception Handling & API Contracts',
        type: 'SLIDES',
        duration: '15 min',
        content:
          'Use @RestControllerAdvice to deliver consistent JSON error payloads so your React Axios interceptor can present user-friendly error states.',
        resourceName: 'error-handling-slides.pptx',
      },
    ],
  },
  {
    id: 2,
    title: 'Modern React JS & Frontend Architecture',
    description:
      'Master React hooks, React Router, reusable component systems, Bootstrap layouts, state management, and clean Axios service layers.',
    category: 'Frontend',
    level: 'Beginner',
    price: 0,
    duration: '11 hours',
    rating: 4.9,
    reviewCount: 215,
    enrolledCount: 930,
    status: 'PUBLISHED',
    instructorId: 'usr-instructor-1',
    instructorName: 'Dr. Priya Nair',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    updatedAt: '2026-12-15',
    outcomes: [
      'Build modular, responsive interfaces with React and Bootstrap 5',
      'Implement protected role-based routes using React Router',
      'Create accessible forms with client-side validation',
      'Decouple UI views from backend API calls using a service layer',
    ],
    materials: [
      {
        id: 'mat-2-1',
        module: 'Module 1: Component Design',
        title: 'Thinking in Reusable Components',
        type: 'VIDEO',
        duration: '16 min',
        content:
          'Break complex dashboards into focused, composable pieces such as CourseCard, StatCard, StatusBadge, and ModalDialog to keep your codebase maintainable.',
        resourceName: 'component-patterns.pdf',
      },
      {
        id: 'mat-2-2',
        module: 'Module 1: Component Design',
        title: 'Routing & Role Guards with React Router',
        type: 'READING',
        duration: '20 min',
        content:
          'Use nested routes, dynamic URL parameters like :courseId, and a ProtectedRoute wrapper to separate Student, Instructor, and Admin experiences.',
        resourceName: 'router-handbook.md',
      },
      {
        id: 'mat-2-3',
        module: 'Module 2: Data & Forms',
        title: 'Axios Service Layers & Mock Toggles',
        type: 'PDF',
        duration: '14 min',
        content:
          'Isolate HTTP requests inside dedicated service files so you can develop against mock data today and flip to your Spring Boot API tomorrow with a single env flag.',
        resourceName: 'axios-service-template.pdf',
      },
    ],
  },
  {
    id: 3,
    title: 'Data Science & Python Analytics',
    description:
      'Analyze real-world datasets with Python, pandas, visualization principles, exploratory statistics, and business storytelling.',
    category: 'Data Science',
    level: 'Intermediate',
    price: 0,
    duration: '16 hours',
    rating: 4.7,
    reviewCount: 98,
    enrolledCount: 512,
    status: 'PUBLISHED',
    instructorId: 'usr-instructor-2',
    instructorName: 'Prof. Daniel Kim',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
    updatedAt: '2026-11-28',
    outcomes: [
      'Clean, transform, and aggregate messy datasets with pandas',
      'Spot trends and anomalies using visual exploration',
      'Apply hypothesis testing to validate product decisions',
      'Present concise executive-ready data narratives',
    ],
    materials: [
      {
        id: 'mat-3-1',
        module: 'Module 1: Data Wrangling',
        title: 'Exploratory Data Analysis Workflow',
        type: 'VIDEO',
        duration: '22 min',
        content:
          'Follow a repeatable checklist for inspecting schemas, missing values, duplicates, and distributions before modeling any dataset.',
        resourceName: 'eda-checklist.pdf',
      },
      {
        id: 'mat-3-2',
        module: 'Module 1: Data Wrangling',
        title: 'Grouping, Merging & Time Series',
        type: 'READING',
        duration: '19 min',
        content:
          'Master groupby aggregations, pivot tables, and resampling techniques to extract weekly and monthly KPI trends.',
        resourceName: 'pandas-recipes.md',
      },
      {
        id: 'mat-3-3',
        module: 'Module 2: Storytelling',
        title: 'Designing Clear Analytical Charts',
        type: 'SLIDES',
        duration: '17 min',
        content:
          'Choose bar, line, scatter, and distribution charts thoughtfully while avoiding misleading scales and visual clutter.',
        resourceName: 'dataviz-deck.pdf',
      },
    ],
  },
  {
    id: 4,
    title: 'UI/UX Design Systems for Web Apps',
    description:
      'Create scalable design tokens, accessible typography, responsive grids, wireframes, and interactive prototypes for SaaS platforms.',
    category: 'Design',
    level: 'Beginner',
    price: 0,
    duration: '9 hours',
    rating: 4.8,
    reviewCount: 74,
    enrolledCount: 418,
    status: 'PUBLISHED',
    instructorId: 'usr-instructor-2',
    instructorName: 'Prof. Daniel Kim',
    gradient: 'linear-gradient(135deg, #db2777 0%, #f43f5e 100%)',
    updatedAt: '2026-12-02',
    outcomes: [
      'Define consistent color, spacing, and typography tokens',
      'Build WCAG-conscious contrast and keyboard focus states',
      'Design intuitive dashboard navigation and empty states',
      'Hand off clean component specifications to engineers',
    ],
    materials: [
      {
        id: 'mat-4-1',
        module: 'Module 1: Visual Foundations',
        title: 'Hierarchy, Spacing & Grid Discipline',
        type: 'VIDEO',
        duration: '15 min',
        content:
          'Use an 8px spacing scale, intentional type weights, and subtle card elevation to guide learners’ attention effortlessly.',
        resourceName: 'spacing-system.pdf',
      },
      {
        id: 'mat-4-2',
        module: 'Module 2: Accessibility',
        title: 'Forms, Validation & Inclusive UX',
        type: 'READING',
        duration: '12 min',
        content:
          'Write helpful inline validation messages, pair every input with a visible label, and make interactive controls clear without relying solely on color.',
        resourceName: 'a11y-checklist.pdf',
      },
    ],
  },
  {
    id: 5,
    title: 'Cloud DevOps, Docker & CI/CD Pipelines',
    description:
      'Containerize full-stack React and Spring Boot apps, automate testing and builds, and monitor production health reliably.',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    price: 0,
    duration: '18 hours',
    rating: 4.6,
    reviewCount: 61,
    enrolledCount: 289,
    status: 'PUBLISHED',
    instructorId: 'usr-instructor-1',
    instructorName: 'Dr. Priya Nair',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    updatedAt: '2026-12-19',
    outcomes: [
      'Write optimized multi-stage Dockerfiles for Java and Node apps',
      'Orchestrate local services cleanly with Docker Compose',
      'Automate linting, unit tests, and builds in CI pipelines',
      'Track latency, error budgets, and structured logs',
    ],
    materials: [
      {
        id: 'mat-5-1',
        module: 'Module 1: Containers',
        title: 'Multi-Stage Docker Builds',
        type: 'VIDEO',
        duration: '20 min',
        content:
          'Shrink production image sizes and harden container security by separating build toolchains from lightweight runtime images.',
        resourceName: 'dockerfile-patterns.pdf',
      },
      {
        id: 'mat-5-2',
        module: 'Module 2: Automation',
        title: 'CI/CD Pipeline Blueprint',
        type: 'SLIDES',
        duration: '18 min',
        content:
          'Connect pull requests to automated build, test, and staging deployment gates so releases stay predictable and low-risk.',
        resourceName: 'cicd-blueprint.pdf',
      },
    ],
  },
  {
    id: 6,
    title: 'SQL & Relational Database Design',
    description:
      'Master normalization, indexing, joins, transactions, and query optimization for high-reliability enterprise applications.',
    category: 'Backend',
    level: 'Beginner',
    price: 0,
    duration: '8 hours',
    rating: 4.7,
    reviewCount: 53,
    enrolledCount: 340,
    status: 'PENDING_REVIEW',
    instructorId: 'usr-instructor-2',
    instructorName: 'Prof. Daniel Kim',
    gradient: 'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
    updatedAt: '2026-12-22',
    outcomes: [
      'Model clean relational schemas with foreign keys and constraints',
      'Write confident JOIN, CTE, and window function queries',
      'Diagnose slow queries using EXPLAIN plans and indexes',
      'Understand ACID transactions and isolation levels',
    ],
    materials: [
      {
        id: 'mat-6-1',
        module: 'Module 1: Schema Design',
        title: 'Normalization Essentials (1NF–3NF)',
        type: 'READING',
        duration: '16 min',
        content:
          'Eliminate redundant data anomalies while balancing practical query ergonomics for reporting and transactional workloads.',
        resourceName: 'normalization-guide.pdf',
      },
    ],
  },
];

export const MOCK_ENROLLMENTS = [
  {
    id: 'enr-1',
    userId: 'usr-student-1',
    courseId: 2,
    status: 'COMPLETED',
    enrolledAt: '2026-11-10',
    completedMaterialIds: ['mat-2-1', 'mat-2-2', 'mat-2-3'],
    lastAccessedAt: '2026-12-20',
  },
  {
    id: 'enr-2',
    userId: 'usr-student-1',
    courseId: 1,
    status: 'ACTIVE',
    enrolledAt: '2026-11-28',
    completedMaterialIds: ['mat-1-1', 'mat-1-2'],
    lastAccessedAt: '2026-12-26',
  },
  {
    id: 'enr-3',
    userId: 'usr-student-1',
    courseId: 3,
    status: 'ACTIVE',
    enrolledAt: '2026-12-12',
    completedMaterialIds: ['mat-3-1'],
    lastAccessedAt: '2026-12-24',
  },
  {
    id: 'enr-4',
    userId: 'usr-student-2',
    courseId: 3,
    status: 'COMPLETED',
    enrolledAt: '2026-11-15',
    completedMaterialIds: ['mat-3-1', 'mat-3-2', 'mat-3-3'],
    lastAccessedAt: '2026-12-18',
  },
];

export const MOCK_ASSIGNMENTS = [
  {
    id: 'asg-1',
    courseId: 1,
    title: 'Design a Course REST Controller',
    dueDate: '2027-01-08',
    maxScore: 100,
    instructions:
      'Create a Spring Boot @RestController exposing GET, POST, PUT, and DELETE endpoints for /api/courses with proper CORS configuration and HTTP status codes.',
    createdBy: 'usr-instructor-1',
    createdAt: '2026-12-01',
    submissions: [
      {
        id: 'sub-1',
        studentId: 'usr-student-1',
        studentName: 'Aarav Mehta',
        submissionUrl: 'https://github.com/example/lms-course-controller',
        notes: 'Implemented all CRUD endpoints with validation and global exception handler.',
        submittedAt: '2026-12-21T14:20:00Z',
        status: 'GRADED',
        grade: 92,
        feedback: 'Clean layered architecture and great error handling! Add pagination next.',
      },
    ],
  },
  {
    id: 'asg-2',
    courseId: 2,
    title: 'Build a Reusable Dashboard Card System',
    dueDate: '2027-01-05',
    maxScore: 100,
    instructions:
      'Develop responsive StatCard, CourseCard, and StatusBadge components in React using Bootstrap grid utilities and clean CSS design tokens.',
    createdBy: 'usr-instructor-1',
    createdAt: '2026-11-20',
    submissions: [
      {
        id: 'sub-2',
        studentId: 'usr-student-1',
        studentName: 'Aarav Mehta',
        submissionUrl: 'https://github.com/example/react-dashboard-cards',
        notes: 'Created accessible reusable components with consistent hover elevation and mobile layout.',
        submittedAt: '2026-12-18T10:15:00Z',
        status: 'GRADED',
        grade: 96,
        feedback: 'Excellent visual polish and prop API design.',
      },
    ],
  },
  {
    id: 'asg-3',
    courseId: 1,
    title: 'Secure Endpoints with JWT Filter',
    dueDate: '2027-01-18',
    maxScore: 100,
    instructions:
      'Draft the Spring Security filter chain design to protect instructor and admin endpoints using stateless JWT bearer tokens.',
    createdBy: 'usr-instructor-1',
    createdAt: '2026-12-15',
    submissions: [
      {
        id: 'sub-3',
        studentId: 'usr-student-2',
        studentName: 'Maya Patel',
        submissionUrl: 'https://github.com/example/jwt-security-demo',
        notes: 'Attached filter chain diagram and sample SecurityFilterChain configuration.',
        submittedAt: '2026-12-23T16:40:00Z',
        status: 'SUBMITTED',
        grade: null,
        feedback: '',
      },
    ],
  },
  {
    id: 'asg-4',
    courseId: 3,
    title: 'Exploratory Analysis Report: Student Retention',
    dueDate: '2027-01-14',
    maxScore: 100,
    instructions:
      'Summarize key drivers of course completion from the sample dataset, including at least two visual insights and actionable recommendations.',
    createdBy: 'usr-instructor-2',
    createdAt: '2026-12-10',
    submissions: [],
  },
];

export const MOCK_QUIZZES = [
  {
    id: 'quiz-1',
    courseId: 2,
    title: 'React Fundamentals & Routing Check',
    description: 'Verify your grasp of hooks, React Router, forms, and component composition.',
    timeLimitMinutes: 10,
    passScore: 70,
    createdBy: 'usr-instructor-1',
    questions: [
      {
        id: 'q-1-1',
        question: 'Which React hook is best suited for synchronizing a component with an external API call?',
        options: ['useEffect', 'useMemo', 'useRef', 'useId'],
        correctIndex: 0,
      },
      {
        id: 'q-1-2',
        question: 'Which React Router component reads dynamic path segments such as /courses/:courseId?',
        options: ['useLocation', 'useParams', 'useNavigate', 'Outlet'],
        correctIndex: 1,
      },
      {
        id: 'q-1-3',
        question: 'Why should API calls live in a dedicated services folder rather than directly inside JSX components?',
        options: [
          'React forbids async functions inside components',
          'To decouple UI rendering from backend integration details',
          'Bootstrap requires Axios interceptors',
          'To disable browser caching',
        ],
        correctIndex: 1,
      },
      {
        id: 'q-1-4',
        question: 'Which Bootstrap utility class aligns flex children vertically centered?',
        options: ['justify-content-center', 'align-items-center', 'text-center', 'm-auto'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'quiz-2',
    courseId: 1,
    title: 'Spring Boot REST & JPA Essentials',
    description: 'Test your knowledge of Spring controllers, entity mapping, and CORS.',
    timeLimitMinutes: 12,
    passScore: 70,
    createdBy: 'usr-instructor-1',
    questions: [
      {
        id: 'q-2-1',
        question: 'Which annotation marks a Java class as a REST API controller returning JSON?',
        options: ['@Service', '@Repository', '@RestController', '@Entity'],
        correctIndex: 2,
      },
      {
        id: 'q-2-2',
        question: 'In backend/course-service, which annotation enables requests from the Vite dev server origin?',
        options: ['@CrossOrigin', '@RequestMapping', '@Id', '@GeneratedValue'],
        correctIndex: 0,
      },
      {
        id: 'q-2-3',
        question: 'Which HTTP method is conventionally used to update an existing course resource?',
        options: ['GET', 'PUT', 'TRACE', 'HEAD'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'quiz-3',
    courseId: 3,
    title: 'Data Wrangling & Statistics Quiz',
    description: 'Quick knowledge check on exploratory analysis and visualization best practices.',
    timeLimitMinutes: 8,
    passScore: 65,
    createdBy: 'usr-instructor-2',
    questions: [
      {
        id: 'q-3-1',
        question: 'Which measure of central tendency is least sensitive to extreme outliers?',
        options: ['Mean', 'Median', 'Range', 'Variance'],
        correctIndex: 1,
      },
      {
        id: 'q-3-2',
        question: 'Which chart type best compares numeric trends over continuous time?',
        options: ['Pie chart', 'Line chart', 'Stacked bar (unordered)', 'Word cloud'],
        correctIndex: 1,
      },
      {
        id: 'q-3-3',
        question: 'What is the first recommended step before fitting a predictive model?',
        options: [
          'Deploy directly to production',
          'Perform exploratory data analysis and data cleaning',
          'Delete half the columns randomly',
          'Skip validation checks',
        ],
        correctIndex: 1,
      },
    ],
  },
];

export const MOCK_QUIZ_ATTEMPTS = [
  {
    id: 'att-1',
    quizId: 'quiz-1',
    courseId: 2,
    userId: 'usr-student-1',
    scorePercent: 100,
    correctCount: 4,
    totalQuestions: 4,
    passed: true,
    answers: [0, 1, 1, 1],
    submittedAt: '2026-12-19T11:30:00Z',
  },
  {
    id: 'att-2',
    quizId: 'quiz-2',
    courseId: 1,
    userId: 'usr-student-1',
    scorePercent: 67,
    correctCount: 2,
    totalQuestions: 3,
    passed: false,
    answers: [2, 1, 1],
    submittedAt: '2026-12-22T15:10:00Z',
  },
];

export const MOCK_CERTIFICATES = [
  {
    id: 'LS-2026-REACT-9042',
    userId: 'usr-student-1',
    recipientName: 'Aarav Mehta',
    courseId: 2,
    courseTitle: 'Modern React JS & Frontend Architecture',
    instructorName: 'Dr. Priya Nair',
    issuedAt: '2026-12-20',
    gradeLabel: 'With Distinction (98%)',
    status: 'VERIFIED',
  },
  {
    id: 'LS-2026-DATA-7715',
    userId: 'usr-student-2',
    recipientName: 'Maya Patel',
    courseId: 3,
    courseTitle: 'Data Science & Python Analytics',
    instructorName: 'Prof. Daniel Kim',
    issuedAt: '2026-12-18',
    gradeLabel: 'Honors (93%)',
    status: 'VERIFIED',
  },
];

export const MOCK_FEEDBACK = [
  {
    id: 'fb-1',
    courseId: 2,
    userId: 'usr-student-1',
    userName: 'Aarav Mehta',
    userRole: 'STUDENT',
    rating: 5,
    category: 'Course Content',
    comment:
      'The Axios service layer walkthrough made connecting React to Spring Boot feel effortless. Loved the clean reusable component patterns!',
    createdAt: '2026-12-20T12:00:00Z',
  },
  {
    id: 'fb-2',
    courseId: 1,
    userId: 'usr-student-2',
    userName: 'Maya Patel',
    userRole: 'STUDENT',
    rating: 5,
    category: 'Instructor',
    comment:
      'Dr. Nair explains microservice boundaries and JPA relationships with crystal clarity. The downloadable architecture diagram is super helpful.',
    createdAt: '2026-12-17T09:45:00Z',
  },
  {
    id: 'fb-3',
    courseId: 3,
    userId: 'usr-student-1',
    userName: 'Aarav Mehta',
    userRole: 'STUDENT',
    rating: 4,
    category: 'Learning Experience',
    comment:
      'Strong practical examples throughout. Adding one more short quiz on hypothesis testing would make Module 2 even better.',
    createdAt: '2026-12-24T18:20:00Z',
  },
];

export const MOCK_ACTIVITY_LOGS = [
  {
    id: 'log-1',
    actor: 'Aarav Mehta',
    action: 'Completed course "Modern React JS & Frontend Architecture" and earned certificate',
    type: 'CERTIFICATE',
    timestamp: '2026-12-20T12:05:00Z',
  },
  {
    id: 'log-2',
    actor: 'Maya Patel',
    action: 'Submitted assignment "Secure Endpoints with JWT Filter"',
    type: 'ASSIGNMENT',
    timestamp: '2026-12-23T16:40:00Z',
  },
  {
    id: 'log-3',
    actor: 'Prof. Daniel Kim',
    action: 'Submitted "SQL & Relational Database Design" for Admin review',
    type: 'COURSE',
    timestamp: '2026-12-22T11:15:00Z',
  },
  {
    id: 'log-4',
    actor: 'Sofia Rodriguez',
    action: 'Updated status of user Liam O’Connor to Suspended',
    type: 'USER',
    timestamp: '2026-12-19T08:50:00Z',
  },
];

export const COURSE_CATEGORIES = [
  'Frontend',
  'Backend',
  'Data Science',
  'Design',
  'Cloud & DevOps',
  'Mobile',
];

export const COURSE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const COURSE_GRADIENTS = [
  'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
  'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
  'linear-gradient(135deg, #db2777 0%, #f43f5e 100%)',
  'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
  'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
];
