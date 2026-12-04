import { ChangeDetectionStrategy, Component } from '@angular/core';
import { principles } from '../../../../data/philosophy.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-philosophy',
  imports: [Reveal, SectionHeading],
  templateUrl: './philosophy.html',
  styleUrl: './philosophy.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Philosophy {
  protected readonly principles = principles;
}
