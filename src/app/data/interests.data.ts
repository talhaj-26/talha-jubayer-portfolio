import { Interest } from '../core/models/content.model';

export const beyondCoding: readonly Interest[] = [
  {
    title: 'Public speaking',
    description: 'Comfortable presenting ideas and sharing knowledge with groups.',
  },
  {
    title: 'Teamwork and collaboration',
    description: 'Enjoys working with others toward a shared outcome.',
  },
  {
    title: 'Event planning',
    description: 'Experienced in coordinating workshops, events and their logistics.',
  },
  {
    title: 'Continuous personal development',
    description: 'Keeps learning through practice, reading and new challenges.',
  },
];

/** These are interests and learning goals, not claims of professional proficiency. */
export const currentlyExploring: readonly Interest[] = [
  {
    title: 'Flutter and Dart',
    description: 'Cross-platform mobile development covered by the current training programme.',
    status: 'learning',
  },
  {
    title: 'Modern software architecture',
    description: 'How to structure applications so they remain understandable as they grow.',
    status: 'exploring',
  },
  {
    title: 'Secure and scalable development',
    description: 'Authentication, validation and architecture choices that hold up under growth.',
    status: 'exploring',
  },
  {
    title: 'Advanced Frontend Interactions & Motion Design',
    description: 'Cinematic interfaces, refined transitions and purposeful motion on the web.',
    status: 'exploring',
  },
];
