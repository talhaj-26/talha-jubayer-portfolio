import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { prefersReducedMotion } from '../utils/motion';

/** Scrolls to a route fragment after lazy content has actually rendered. */
@Injectable({ providedIn: 'root' })
export class AnchorScrollService {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private frame = 0;
  private activeId = '';

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        const fragment = event.urlAfterRedirects.split('#')[1];
        if (fragment) {
          this.scrollTo(decodeURIComponent(fragment));
        }
      });

    this.destroyRef.onDestroy(() => this.cancel());
  }

  private scrollTo(id: string): void {
    this.cancel();
    this.activeId = id;
    let attempts = 0;

    const attempt = (): void => {
      if (this.activeId !== id) {
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        this.frame = 0;
        return;
      }
      if (attempts++ < 40) {
        this.frame = requestAnimationFrame(attempt);
      } else {
        this.frame = 0;
      }
    };

    this.frame = requestAnimationFrame(attempt);
  }

  private cancel(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
  }
}
