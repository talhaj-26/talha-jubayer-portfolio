import { LeadershipCapability } from '../core/models/content.model';
import { tourismSocietyExperience } from './experience.data';

export const leadershipRole = tourismSocietyExperience;

export const leadershipCapabilities: readonly LeadershipCapability[] = [
  {
    title: 'Training coordination',
    description:
      'Planned and coordinated training sessions and workshops while Head of Training and Development.',
  },
  {
    title: 'Workshop development',
    description: 'Developed workshop material and supported delivery for society members.',
  },
  {
    title: 'Industrial visits and networking',
    description: 'Organised visits and networking opportunities connecting members with the industry.',
  },
  {
    title: 'Event and speaker coordination',
    description: 'Coordinated event planning, speaker arrangements and logistics.',
  },
  {
    title: 'Mentoring and teamwork',
    description: 'Worked alongside teammates and supported members through shared learning.',
  },
];
