import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroMotion } from '../../../../core/services/hero-motion.service';
import { ViewportObserverService } from '../../../../core/services/viewport-observer.service';
import { Magnetic } from '../../../../shared/directives/magnetic/magnetic';
import { ProfilePhoto } from '../../../../shared/ui/profile-photo/profile-photo';
import { profile } from '../../../../data/profile.data';
import { training } from '../../../../data/experience.data';
import { SocialIcon } from '../../../../shared/ui/social-icon/social-icon';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, ProfilePhoto, SocialIcon, Magnetic],
  providers: [HeroMotion],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly profile = profile;
  protected readonly training = training;
  protected readonly nameParts = profile.name.split(' ');

  protected readonly socialLinks = profile.socialLinks.filter(
    (link) => link.label === 'GitHub' || link.label === 'LinkedIn',
  );

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewport = inject(ViewportObserverService);
  private readonly motion = inject(HeroMotion);
  private readonly destroyRef = inject(DestroyRef);
  private section?: HTMLElement;

  constructor() {
    afterNextRender(() => {
      const section = this.host.nativeElement.querySelector<HTMLElement>('.hero');
      if (!section) {
        return;
      }
      this.section = section;
      this.viewport.observe(
        section,
        (visible) => section.classList.toggle('hero--paused', !visible),
        'hero-visibility',
        { threshold: 0 },
      );
      void this.motion.activate(section);
    });

    this.destroyRef.onDestroy(() => {
      if (this.section) {
        this.viewport.unobserve(this.section, 'hero-visibility');
      }
      this.motion.deactivate();
    });
  }
}
