
export const profile = {
  name: 'Pranav Salunkhe',
  location: 'Pune, India',
  email: 'pranavsalunkhe0207@gmail.com',
  phone: '+91 73504 39539',
  phoneLink: '+917350439539',
  github: 'https://github.com/pranavsalunkhe002',
  linkedin: 'https://www.linkedin.com/in/pranav-salunkhe-b58198340',
};

export const skills = [
  {
    title: 'Backend Development',
    items: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'JDBC',
      'REST APIs',
    ],
  },
  {
    title: 'Frontend Development',
    items: [
      'React.js',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
    ],
  },
  {
    title: 'Database Management',
    items: ['MySQL', 'SQL Server', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Tools & Practices',
    items: [
      'Git',
      'GitHub',
      'Maven',
      'IntelliJ IDEA',
      'VS Code',
      'Postman',
      'Object-Oriented Programming',
    ],
  },
];

export const projects = [
  {
    name: 'College Examination Management System',
    type: 'Full-Stack Examination Administration Platform',
    category: 'Full Stack',
    featured: true,
    status: 'Personal Project',

    description:
      'A comprehensive web-based platform designed to digitize and simplify college examination department operations, from academic configuration and exam registration to hall tickets and result management.',

    longDescription:
      'Developed a centralized examination management system that helps administrators manage academic structures, students, faculty, examination schedules and student results. The application provides dedicated modules for handling the examination lifecycle and organizing academic information.',

    highlights: [
      'Academic year, course, semester and class management',
      'Student and faculty record management',
      'Subject and faculty-subject assignment management',
      'Examination session and exam form management',
      'Examination timetable management',
      'Hall ticket generation and management',
      'Student marks entry and result processing',
      'REST API integration between frontend and backend',
    ],

    stack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'React',
      'MySQL',
      'REST APIs',
    ],

    href: '',
    githubLabel: 'Repository coming soon',
  },

  {
    name: 'Online Banking System',
    type: 'Full-Stack Banking Application',
    category: 'Full Stack',
    featured: true,
    status: 'Completed Project',

    description:
      'A full-stack banking application that provides secure user authentication and essential banking operations through a modern web interface.',

    longDescription:
      'Built using Spring Boot, React and MySQL, this project demonstrates backend development, authentication, database integration and transaction-oriented application workflows. JWT-based authentication is used to manage secure user sessions.',

    highlights: [
      'User registration and login',
      'JWT-based authentication',
      'Role-based access control',
      'Bank account operations',
      'Deposit and withdrawal functionality',
      'Fund transfer functionality',
      'Transaction history and records',
      'REST API integration',
      'MySQL database management',
    ],

    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'React',
      'MySQL',
      'JWT',
    ],

    href: 'https://github.com/pranavsalunkhe002/Bank-Management-System',
    githubLabel: 'View Source Code',
  },

  {
    name: 'Ride Booking System',
    type: 'Java Desktop Application',
    category: 'Java Application',
    featured: false,
    status: 'Completed Project',

    description:
      'A Java-based ride booking application that manages customers, drivers and ride booking operations with database connectivity.',

    longDescription:
      'Developed a desktop application using Java Swing and JDBC to demonstrate object-oriented programming, database connectivity and CRUD operations. The system organizes ride-related information and supports essential booking management workflows.',

    highlights: [
      'Customer information management',
      'Driver information management',
      'Ride booking management',
      'Create, read, update and delete operations',
      'MySQL database connectivity using JDBC',
      'Input validation and exception handling',
      'Object-oriented application design',
    ],

    stack: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'OOP'],

    href: 'https://github.com/pranavsalunkhe002/Ride-Booking-System-Java',
    githubLabel: 'View Source Code',
  },

  {
    name: 'Campus Job Portal',
    type: 'College Recruitment Platform',
    category: 'Web Application',
    featured: false,
    status: 'Completed Project',

    description:
      'A recruitment platform designed to connect students, colleges and recruiters through a centralized job application system.',

    longDescription:
      'Developed a web-based campus recruitment platform that organizes job opportunities and recruitment activities. The system supports student profiles, company and job management, and application tracking, helping streamline the campus placement process.',

    highlights: [
      'Student profile management',
      'Company and recruiter management',
      'Job posting and listing management',
      'Student job application tracking',
      'SQL Server database integration',
      'Role-based access functionality',
      'Responsive web interface',
    ],

    stack: ['ASP.NET', 'C#', 'SQL Server', 'HTML5', 'CSS3'],

    href: 'https://github.com/pranavsalunkhe002/Asp.Net-Project---Campus-Job-Portal-',
    githubLabel: 'View Source Code',
  },

  {
    name: 'Food Bridge',
    type: 'Food Donation & Delivery Platform',
    category: 'Web Application',
    featured: false,
    status: 'Completed Project',

    description:
      'A food donation platform concept that connects food donors with organizations to coordinate food donation requests and delivery activities.',

    longDescription:
      'Designed to support the coordination of surplus food donations by providing a platform where donors and organizations can participate in the donation process. The project focuses on organizing donation requests and delivery-related information.',

    highlights: [
      'Food donor information management',
      'Donation request management',
      'NGO and organization coordination',
      'Food donation tracking',
      'Delivery management workflow',
      'SQL Server database integration',
      'Web-based user interface',
    ],

    stack: ['ASP.NET', 'C#', 'SQL Server', 'HTML5', 'CSS3'],

    href: 'https://github.com/pranavsalunkhe002/Food-Bridge-Project',
    githubLabel: 'View Source Code',
  },

  {
    name: 'Student Management System',
    type: 'Django Web Application',
    category: 'Web Application',
    featured: false,
    status: 'Completed Project',

    description:
      'A student administration application designed to organize student information, attendance, course details and academic performance.',

    longDescription:
      'Developed using Python and Django, this application demonstrates web development fundamentals, database integration and structured data management. It provides functionality for maintaining student-related academic information.',

    highlights: [
      'Student information management',
      'Attendance management',
      'Course information management',
      'Academic performance tracking',
      'User authentication',
      'Role-based access functionality',
      'Django ORM and SQLite integration',
    ],

    stack: ['Python', 'Django', 'SQLite', 'HTML5', 'CSS3'],

    href: 'https://github.com/pranavsalunkhe002/Student-Management-System',
    githubLabel: 'View Source Code',
  },
];

export const education = [
  {
    degree: 'M.Sc. Computer Science',
    institute: 'School of Information Technology, IU Pune',
    year: '2026 - 2027',
    result: 'CGPA: 8.09',
  },
  {
    degree: 'B.Sc. Computer Science',
    institute: 'SMT Kasturbai Walchand College, Sangli',
    year: '2025',
    result: 'CGPA: 9.50',
  },
  {
    degree: 'Higher Secondary Certificate',
    institute: 'HSC',
    year: '2022',
    result: '68.83%',
  },
  {
    degree: 'Secondary School Certificate',
    institute: 'SSC',
    year: '2020',
    result: '84.80%',
  },
];

export const training = [
  {
    name: 'Fuel Institute, Pune',
    detail:
      'Technical training in Core Java, JDBC, exception handling, object-oriented programming and MySQL.',
  },
  {
    name: 'Compacare IT Solutions',
    detail:
      'Technical training covering programming fundamentals and software development technologies.',
  },
];
