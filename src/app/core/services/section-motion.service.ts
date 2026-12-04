import { Injectable } from '@angular/core';
import { prefersReducedMotion } from '../utils/motion';

type GsapModule = typeof import('gsap');
type ScrollTriggerModule = typeof import('gsap/ScrollTrigger');

/** Targeted ScrollTrigger reveals. Content stays visible if this module never loads. */
@Injectable()
export class SectionMotion {
  private context: { revert(): void } | null = null;
  private destroyed = false;

  async activate(root: HTMLElement): Promise<void> {
    if (this.destroyed || this.context || prefersReducedMotion()) {
      return;
    }

    const [gsapModule, scrollTriggerModule] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (this.destroyed) {
      return;
    }

    const gsap = gsapModule.gsap;
    const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    this.context = gsap.context(() => {
      const groups: readonly { selector: string; y?: number; x?: number; stagger: number }[] = [
        { selector: '.section-heading > *', y: 22, stagger: 0.07 },
        { selector: '.projects__body > *', y: 24, stagger: 0.06 },
        { selector: '.skills__card > *', y: 18, stagger: 0.05 },
        { selector: '.journey__card', x: -24, stagger: 0.08 },
        { selector: '.experience__entry > *', y: 20, stagger: 0.06 },
        { selector: '.leadership__item > *', y: 18, stagger: 0.06 },
        { selector: '.contact__inner > *', y: 18, stagger: 0.07 },
      ];

      for (const group of groups) {
        const elements = gsap.utils.toArray<HTMLElement>(group.selector);
        if (!elements.length) {
          continue;
        }
        gsap.from(elements, {
          opacity: 0,
          y: group.y ?? 0,
          x: group.x ?? 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: group.stagger,
          immediateRender: false,
          scrollTrigger: {
            trigger: elements[0].closest('section') ?? elements[0],
            start: 'top 78%',
            once: true,
          },
        });
      }

      const progress = root.querySelector<HTMLElement>('.journey__progress');
      const timeline = root.querySelector<HTMLElement>('.journey__timeline');
      if (progress && timeline) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: timeline, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 },
          },
        );
      }

      ScrollTrigger.refresh();
    }, root);
  }

  deactivate(): void {
    this.destroyed = true;
    this.context?.revert();
    this.context = null;
  }
}
