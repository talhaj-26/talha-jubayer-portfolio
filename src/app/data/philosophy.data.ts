import { Principle } from '../core/models/philosophy.model';

export const principles: readonly Principle[] = [
  {
    title: 'Clean and maintainable code',
    description: 'Write readable, organised code that is easy to change without unintended side effects.',
  },
  {
    title: 'Secure application development',
    description: 'Validate inputs, protect data and treat authentication and authorisation deliberately.',
  },
  {
    title: 'Scalable architecture',
    description: 'Structure features so the codebase can grow without becoming tangled or brittle.',
  },
  {
    title: 'User-centred design',
    description: 'Build around real user needs, clarity and accessibility.',
  },
  {
    title: 'Practical problem solving',
    description: 'Understand the problem before choosing a tool, then check the result against reality.',
  },
  {
    title: 'Continuous learning',
    description: 'Improve through deliberate practice, reading and new project work.',
  },
  {
    title: 'Testing and reliability',
    description: 'Use tests and review to make behaviour predictable and regressions visible.',
  },
];
