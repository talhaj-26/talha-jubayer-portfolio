import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
} from '@angular/core';
import { SectionMotion } from '../../core/services/section-motion.service';
import { About } from './sections/about/about';
import { Achievements } from './sections/achievements/achievements';
import { BeyondCoding } from './sections/beyond-coding/beyond-coding';
import { CaseStudyPreview } from './sections/case-study-preview/case-study-preview';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Exploring } from './sections/exploring/exploring';
import { Hero } from './sections/hero/hero';
import { Journey } from './sections/journey/journey';
import { Leadership } from './sections/leadership/leadership';
import { Philosophy } from './sections/philosophy/philosophy';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    About,
    Journey,
    Skills,
    Projects,
    CaseStudyPreview,
    Philosophy,
    Experience,
    Leadership,
    Achievements,
    BeyondCoding,
    Exploring,
    Contact,
  ],
  providers: [SectionMotion],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(SectionMotion);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      void this.motion.activate(this.host.nativeElement);
    });
    this.destroyRef.onDestroy(() => this.motion.deactivate());
  }
}
