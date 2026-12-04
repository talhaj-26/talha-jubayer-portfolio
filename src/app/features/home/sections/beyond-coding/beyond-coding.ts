import { ChangeDetectionStrategy, Component } from '@angular/core';
import { beyondCoding } from '../../../../data/interests.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-beyond-coding',
  imports: [Reveal, SectionHeading],
  templateUrl: './beyond-coding.html',
  styleUrl: './beyond-coding.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeyondCoding {
  protected readonly interests = beyondCoding;
}
