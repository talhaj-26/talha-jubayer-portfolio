import { JourneyStep } from '../core/models/profile.model';
import {
  panPacificExperience,
  radissonExperience,
  tourismSocietyExperience,
  training,
} from './experience.data';

export const journeySteps: readonly JourneyStep[] = [
  {
    id: 'pan-pacific',
    title: panPacificExperience.role,
    organization: panPacificExperience.organization,
    period: panPacificExperience.period,
    track: 'hospitality',
    description: panPacificExperience.context,
  },
  {
    id: 'tourism-society',
    title: tourismSocietyExperience.role,
    organization: tourismSocietyExperience.organization,
    period: tourismSocietyExperience.period,
    track: 'leadership',
    description: tourismSocietyExperience.context,
  },
  {
    id: 'radisson-blu',
    title: radissonExperience.role,
    organization: radissonExperience.organization,
    period: radissonExperience.period,
    track: 'hospitality',
    description: radissonExperience.context,
  },
  {
    id: 'isdb-bisew',
    title: training.focus,
    organization: training.program,
    period: 'In progress',
    track: 'technology',
    description: 'Web and mobile app development training, currently in progress.',
    status: training.status,
  },
];

export const journeyLede =
  'A timeline of hospitality, leadership and technology — one professional foundation, changing direction.';

export const journeyInsight =
  'Hospitality experience developed customer understanding, communication, teamwork, discipline and professional responsibility. The technology journey builds on that foundation through practical learning, application building and technical problem-solving.';
