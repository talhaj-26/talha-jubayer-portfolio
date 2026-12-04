import { achievements } from './achievements.data';
import { education, experiences, training } from './experience.data';
import { currentlyExploring } from './interests.data';
import { featuredProject, projects } from './projects.data';
import { profile } from './profile.data';

describe('portfolio data integrity', () => {
  it('uses unique project slugs and verified repository URLs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of projects) {
      expect(project.repository).toMatch(/^https:\/\/github\.com\/talhaj-26\//);
      expect(project.summary.length).toBeGreaterThan(20);
    }
    expect(projects.length).toBe(7);
    expect(featuredProject.slug).toBe('travixa');
    expect(featuredProject.backendRepository).toBe('https://github.com/talhaj-26/travixa_backend');
  });

  it('keeps the Android app separate from the web platform project', () => {
    const android = projects.find((project) => project.slug === 'travixa-android');
    expect(android).toBeDefined();
    expect(android?.title).toBe('TRAVIXA Android App');
    expect(android?.category).toBe('mobile-application');
    expect(android?.repository).toBe('https://github.com/talhaj-26/travixa-android');
    expect(android?.liveDemo).toBeNull();
    expect(android?.screenshot).toBe('/images/projects/travixa-android-home.jpg');
  });

  it('keeps the profile identity and verified contact links', () => {
    expect(profile.name).toBe('Talha Jubayer');
    expect(profile.tagline).toBe('Turning Ideas Into Digital Solutions.');
    expect(profile.email).toBe('talhaj2027@gmail.com');
    expect(profile.socialLinks.map((link) => link.url)).toEqual([
      'https://github.com/talhaj-26',
      'https://www.linkedin.com/in/tjubayer/',
      'https://www.facebook.com/md.talha.jubayer.640032',
      'https://x.com/TalhaJubayer365',
      'https://WA.me/8801840828410',
    ]);
  });

  it('references the local static profile photograph', () => {
    expect(profile.photoUrl).toBe('/images/profile/talha-profile.jpg');
    expect(profile.photoAlt).toContain('Talha Jubayer');
  });

  it('does not publish an unverified institution or completed training', () => {
    expect(education.degree).toBe('BBA');
    expect(education.institution).toBeNull();
    expect(training.status).toBe('in-progress');
    expect(experiences.map((item) => item.period)).toEqual([
      'February 2024 – January 2026',
      'September 2021 – August 2022',
      'February 2023 – January 2024',
    ]);
  });

  it('keeps achievements factual and exploration items clearly learning-focused', () => {
    expect(achievements.length).toBe(4);
    expect(achievements.some((item) => /certificate|award|rank/i.test(item.title))).toBe(false);
    expect(currentlyExploring.every((item) => Boolean(item.status))).toBe(true);
    expect(currentlyExploring.some((item) => /3d/i.test(item.title + item.description))).toBe(false);
  });
});
