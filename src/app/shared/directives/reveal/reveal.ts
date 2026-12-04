import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { ViewportObserverService } from '../../../core/services/viewport-observer.service';

/** Adds `.is-visible` through one shared observer; without JS, content stays visible. */
@Directive({
  selector: '[appReveal]',
})
export class Reveal {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewport = inject(ViewportObserverService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const element = this.host.nativeElement;
    element.classList.add('reveal');

    this.viewport.observe(
      element,
      (visible) => {
        if (visible) {
          element.classList.add('is-visible');
          this.viewport.unobserve(element, 'reveal');
        }
      },
      'reveal',
    );

    this.destroyRef.onDestroy(() => this.viewport.unobserve(element, 'reveal'));
  }
}
