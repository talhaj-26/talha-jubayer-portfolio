import { Project } from '../core/models/project.model';

/**
 * Descriptions are limited to what is present in the public repositories at
 * github.com/talhaj-26. No metrics or outcomes are claimed.
 */
const travixa: Project = {
  slug: 'travixa',
  title: 'TRAVIXA',
  category: 'platform',
  featured: true,
  summary:
    'A two-part tourism and hospitality platform: an Angular front end and a Spring Boot REST API.',
  purpose:
    'Brings hotel, restaurant, transport, tour-package and booking domains into one Angular and Spring Boot codebase.',
  stack: ['Angular', 'TypeScript', 'SCSS', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Maven'],
  repository: 'https://github.com/talhaj-26/travixa',
  backendRepository: 'https://github.com/talhaj-26/travixa_backend',
  liveDemo: 'https://travixa-travelyou.vercel.app',
  highlights: [
    'Angular front end with domain services for bookings, hotels, restaurants, transport and tours',
    'Spring Boot controller layer with OpenAPI configuration and a Postman Auth API collection',
    'JWT authentication configuration and role and permission services',
    'Dockerfile and JPA entity model in the backend repository',
  ],
  architecture: [
    'Angular core layer with config, guards, interceptors, models and services',
    'Spring Boot packages for controllers, services, repositories, entities, DTOs, security and configuration',
    'OpenAPI and CORS configuration in the backend',
    'Maven build and Dockerfile in the backend repository',
  ],
};

export const featuredProject: Project = travixa;

export const projects: readonly Project[] = [
  travixa,
  {
    slug: 'travixa-android',
    title: 'TRAVIXA Android App',
    category: 'mobile-application',
    summary:
      'Native Android tourism app for discovering destinations, stays and rooms, with booking, simulated payment and invoice flows.',
    purpose:
      'A separate mobile application backed by the Spring Boot API, with Firestore catalog backup and an offline Room cache.',
    stack: ['Java', 'Android', 'Room', 'Firestore', 'Retrofit', 'Spring Boot'],
    repository: 'https://github.com/talhaj-26/travixa-android',
    liveDemo: null,
    screenshot: '/images/projects/travixa-android-home.jpg',
    highlights: [
      '25 destinations, 135 accommodations and 675 room types verified in the repository',
      'Booking, simulated demo payment and backend-generated PDF invoice workflows',
      'Catalog fallback: Spring Boot API, Firestore backup, Room offline cache',
      '60 unit tests reported in the published source revision',
    ],
    architecture: [
      'Java/XML Android app with five bottom tabs and nested destination-to-invoice flow',
      'Retrofit client for Spring Boot authentication, booking, payment and invoice APIs',
      'Firestore catalog fallback and Room local cache with data-source badge',
      'JUnit unit tests and Espresso instrumentation tests present in repository',
    ],
  },
  {
    slug: 'student-management-system',
    title: 'Student Management System',
    category: 'management-system',
    summary: 'A Java web application for student records with JSP views and PostgreSQL.',
    purpose: 'An academic web application for creating, viewing and managing student records.',
    stack: ['Java', 'Jakarta EE', 'JSP', 'PostgreSQL'],
    repository: 'https://github.com/talhaj-26/Student-Management-System-SMS-',
    liveDemo: null,
    highlights: [
      'Student form, list and view JSP pages',
      'Servlet and JPA repository layer with a Student entity',
      'PostgreSQL connection configuration',
    ],
    architecture: [
      'JSP views backed by servlets, a service layer and a JPA repository',
      'Persistence configuration and PostgreSQL connection settings',
    ],
  },
  {
    slug: 'employee-management-system',
    title: 'Employee Management System',
    category: 'management-system',
    summary: 'A Java web application for employee records using JSP, JDBC and PostgreSQL.',
    purpose: 'An academic web application for creating, viewing and managing employee records.',
    stack: ['Java', 'Jakarta EE', 'JSP', 'JDBC', 'PostgreSQL'],
    repository: 'https://github.com/talhaj-26/Employee-Management-System-EMS',
    liveDemo: null,
    highlights: [
      'Employee form, list and view JSP pages',
      'Servlet and JDBC repository layer',
      'PostgreSQL connection configuration',
    ],
    architecture: [
      'JSP views backed by servlets and a JDBC repository',
      'Persistence configuration and PostgreSQL connection settings',
    ],
  },
  {
    slug: 'javascript-logic-projects',
    title: 'JavaScript Logic Projects',
    category: 'logic-exercise',
    summary: 'Four standalone HTML pages practising JavaScript logic and form validation.',
    purpose: 'Small, self-contained exercises for practising JavaScript logic and validation.',
    stack: ['HTML', 'JavaScript', 'Bootstrap'],
    repository: 'https://github.com/talhaj-26/js-logic-build',
    liveDemo: null,
    highlights: [
      'Number and logic exercises in separate pages',
      'An online form validation page',
    ],
    architecture: ['Standalone HTML files with JavaScript and no build step'],
  },
  {
    slug: 'prothom-alo-recreation',
    title: 'Prothom Alo Web Page',
    category: 'recreation',
    summary: 'A front-end recreation of a news publication page.',
    purpose: 'A front-end exercise reproducing the layout of an existing news publication page.',
    stack: ['HTML', 'CSS'],
    repository: 'https://github.com/talhaj-26/Prothom_Alo-web-page',
    liveDemo: 'https://prothomalo-web-page.vercel.app',
    highlights: ['Responsive news-page layout built by hand'],
    architecture: ['Static HTML and CSS layout with no framework'],
  },
  {
    slug: 'ecommerce-landing-recreation',
    title: 'E-commerce Landing Page',
    category: 'recreation',
    summary: 'A responsive product landing page built with HTML5 and Bootstrap 5.',
    purpose: 'A responsive design exercise using Bootstrap components for an e-commerce landing page.',
    stack: ['HTML', 'CSS', 'Bootstrap'],
    repository: 'https://github.com/talhaj-26/bootstrap_e-commerce_landing_web-page',
    liveDemo: 'https://bootstrap-e-commerce-landing-web-pa.vercel.app',
    highlights: ['Navigation, hero, categories and product sections'],
    architecture: ['Static HTML and Bootstrap 5 components with no build step'],
  },
];
