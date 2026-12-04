import { Achievement } from '../core/models/content.model';

/** Verified milestones only — no awards, certificates, rankings or metrics. */
export const achievements: readonly Achievement[] = [
  {
    title: 'Five-star hospitality experience',
    description:
      'Guest-facing roles at Radisson Blu Chattogram Bay View and Pan Pacific Sonargaon Dhaka.',
  },
  {
    title: 'Society leadership',
    description: 'Former Head of Training and Development at Tourism Society of DIIT.',
  },
  {
    title: 'Transition into software development',
    description:
      'Began web and mobile app development training through the IsDB-BISEW IT Scholarship Programme; training is in progress.',
  },
  {
    title: 'Practical project development',
    description: 'Built and published Angular, Java and JavaScript projects on GitHub.',
  },
];
