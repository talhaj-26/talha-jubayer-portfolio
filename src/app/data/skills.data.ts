import { SkillGroup } from '../core/models/profile.model';

/** Each entry is supported by the Master Brief or by the public repositories. */
export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'frontend',
    description: 'Interfaces built in Angular projects, training work and front-end recreations.',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'SCSS' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Angular' },
      { name: 'Responsive UI Development', note: 'Recreation projects' },
    ],
  },
  {
    title: 'Backend',
    icon: 'backend',
    description: 'Java web services and server-side applications from verified repositories.',
    skills: [
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'Spring Security', note: 'JWT security configuration in TRAVIXA backend' },
      { name: 'REST API Development', note: 'Controller layer in TRAVIXA backend' },
      { name: 'JDBC' },
      { name: 'Jakarta EE' },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    description: 'Relational persistence used in management systems and the TRAVIXA backend.',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'SQL' },
      { name: 'Database Design', note: 'JPA entities and relational models' },
    ],
  },
  {
    title: 'Mobile Development',
    icon: 'mobile',
    description: 'Areas covered by the IsDB-BISEW programme, which is currently in progress.',
    skills: [
      { name: 'Android Development with Java', note: 'In training' },
      { name: 'Flutter and Dart', note: 'Currently learning' },
    ],
  },
  {
    title: 'Tools and Practices',
    icon: 'tools',
    description: 'Tools visible in the repositories and working habits stated in the profile.',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman', note: 'TRAVIXA Auth API collection' },
      { name: 'Maven' },
      { name: 'Clean Code', note: 'Working practice' },
      { name: 'Problem Solving', note: 'Personal strength' },
    ],
  },
];
