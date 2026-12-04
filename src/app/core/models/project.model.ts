export type ProjectCategory =
  | 'platform'
  | 'mobile-application'
  | 'management-system'
  | 'logic-exercise'
  | 'recreation';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly repository: string | null;
  readonly backendRepository?: string;
  readonly liveDemo: string | null;
  readonly screenshot?: string;
  readonly highlights: readonly string[];
  readonly featured?: boolean;
  readonly purpose?: string;
  readonly architecture?: readonly string[];
}
