import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../../../data/profile.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [Reveal, SectionHeading],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = profile;
}
