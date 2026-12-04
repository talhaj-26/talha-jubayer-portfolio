import { ChangeDetectionStrategy, Component } from '@angular/core';
import { currentlyExploring } from '../../../../data/interests.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-exploring',
  imports: [Reveal, SectionHeading],
  templateUrl: './exploring.html',
  styleUrl: './exploring.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Exploring {
  protected readonly interests = currentlyExploring;
}
