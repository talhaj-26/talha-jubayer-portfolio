import { Education, Experience, Training } from '../core/models/profile.model';

const radisson: Experience = {
  organization: 'Radisson Blu Chattogram Bay View',
  role: 'Casual Associate, Food & Beverage Service',
  period: 'February 2024 – January 2026',
  context: 'Guest-facing service in a five-star environment with teamwork and coordination.',
  responsibilities: [
    'Guest-facing food and beverage service',
    'Coordinating with service colleagues during shifts',
    'Working to the service standards of a five-star hotel',
  ],
  transferableSkills: [
    'Customer understanding',
    'Communication',
    'Teamwork',
    'Discipline and professional responsibility',
  ],
};

const panPacific: Experience = {
  organization: 'Pan Pacific Sonargaon Dhaka',
  role: 'Casual Associate, Food & Beverage Service',
  period: 'September 2021 – August 2022',
  context: 'Guest-facing service, communication and disciplined daily operations.',
  responsibilities: [
    'Guest-facing food and beverage service',
    'Daily service operations in a five-star hotel',
    'Communication with guests and colleagues',
  ],
  transferableSkills: ['Customer understanding', 'Communication', 'Teamwork', 'Professional responsibility'],
};

const tourismSociety: Experience = {
  organization: 'Tourism Society of DIIT',
  role: 'Former Head of Training and Development',
  period: 'February 2023 – January 2024',
  context: 'Training coordination, workshops and event planning.',
  responsibilities: [
    'Coordinated training sessions and workshops',
    'Organised industrial visits and networking opportunities',
    'Coordinated event planning, speakers and logistics',
    'Worked with teammates and supported members',
  ],
  transferableSkills: ['Leadership', 'Event planning', 'Public speaking', 'Teamwork'],
};

export const experiences: readonly Experience[] = [radisson, panPacific, tourismSociety];

export const radissonExperience: Experience = radisson;
export const panPacificExperience: Experience = panPacific;
export const tourismSocietyExperience: Experience = tourismSociety;

export const education: Education = {
  degree: 'BBA',
  field: 'Tourism & Hospitality Management',
  graduationYear: 2023,
  institution: null,
  note: 'Official institution name pending verification before publication.',
};

export const training: Training = {
  program: 'IsDB-BISEW IT Scholarship Programme',
  focus: 'Web and Mobile App Development using Spring Boot, Android & Flutter',
  status: 'in-progress',
};
