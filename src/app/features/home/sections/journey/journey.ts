import { ChangeDetectionStrategy, Component } from '@angular/core';
import { journeyInsight, journeyLede, journeySteps } from '../../../../data/journey.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-journey',
  imports: [Reveal, SectionHeading],
  templateUrl: './journey.html',
  styleUrl: './journey.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Journey {
  protected readonly steps = journeySteps;
  protected readonly lede = journeyLede;
  protected readonly insight = journeyInsight;
}
