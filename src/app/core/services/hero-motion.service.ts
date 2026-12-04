import { Injectable } from '@angular/core';
import { prefersReducedMotion } from '../utils/motion';

/** Isolated, lazily loaded GSAP interaction. No pinning and no scroll hijacking. */
@Injectable()
export class HeroMotion {
  private disposer: (() => void) | undefined;
  private destroyed = false;

  async activate(root: HTMLElement): Promise<void> {
    if (this.destroyed || this.disposer || prefersReducedMotion()) {
      return;
    }

    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);

    if (this.destroyed) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const scrollTrigger = () => ({
      trigger: root,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
    });

    const context = gsap.context(() => {
      gsap.to('.hero__copy', {
        y: -40,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: scrollTrigger(),
      });
      gsap.to('.hero__visual', {
        y: 56,
        ease: 'none',
        scrollTrigger: scrollTrigger(),
      });
    }, root);

    this.disposer = () => context.revert();
  }

  deactivate(): void {
    this.destroyed = true;
    this.disposer?.();
    this.disposer = undefined;
  }
}
