import { ChangeDetectionStrategy, Component } from '@angular/core';
import { achievements } from '../../../../data/achievements.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-achievements',
  imports: [Reveal, SectionHeading],
  templateUrl: './achievements.html',
  styleUrl: './achievements.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Achievements {
  protected readonly achievements = achievements;
}
