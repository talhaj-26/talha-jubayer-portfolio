import { ChangeDetectionStrategy, Component } from '@angular/core';
import { leadershipCapabilities, leadershipRole } from '../../../../data/leadership.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-leadership',
  imports: [Reveal, SectionHeading],
  templateUrl: './leadership.html',
  styleUrl: './leadership.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Leadership {
  protected readonly role = leadershipRole;
  protected readonly capabilities = leadershipCapabilities;
}
