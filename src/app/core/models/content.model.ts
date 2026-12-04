export interface LeadershipCapability {
  readonly title: string;
  readonly description: string;
}

export interface Achievement {
  readonly title: string;
  readonly description: string;
}

export interface Interest {
  readonly title: string;
  readonly description: string;
  readonly status?: 'learning' | 'exploring';
}
