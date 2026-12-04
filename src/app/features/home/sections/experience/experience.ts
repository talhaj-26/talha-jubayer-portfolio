import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, experiences, training } from '../../../../data/experience.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-experience',
  imports: [Reveal, SectionHeading],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly experiences = experiences;
  protected readonly education = education;
  protected readonly training = training;
}
