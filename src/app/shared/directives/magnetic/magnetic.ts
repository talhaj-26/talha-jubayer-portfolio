import { DestroyRef, Directive, ElementRef, inject, input, Renderer2 } from '@angular/core';
import { hasFinePointer, prefersReducedMotion } from '../../../core/utils/motion';

@Directive({
  selector: '[appMagnetic]',
})
export class Magnetic {
  readonly strength = input(0.18);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);
  private frame = 0;
  private pending: { x: number; y: number } | null = null;

  constructor() {
    if (!hasFinePointer() || prefersReducedMotion()) {
      return;
    }

    const element = this.host.nativeElement;
    let rect = element.getBoundingClientRect();

    const onEnter = (): void => {
      rect = element.getBoundingClientRect();
    };

    const onMove = (event: PointerEvent): void => {
      this.pending = {
        x: (event.clientX - rect.left - rect.width / 2) * this.strength(),
        y: (event.clientY - rect.top - rect.height / 2) * this.strength(),
      };
      this.schedule(element);
    };

    const onLeave = (): void => {
      this.pending = null;
      this.schedule(element);
    };

    const onDown = (): void => this.renderer.setStyle(element, 'scale', '0.985');
    const onUp = (): void => this.renderer.removeStyle(element, 'scale');

    element.addEventListener('pointerenter', onEnter, { passive: true });
    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerleave', onLeave, { passive: true });
    element.addEventListener('pointerdown', onDown, { passive: true });
    element.addEventListener('pointerup', onUp, { passive: true });

    this.destroyRef.onDestroy(() => {
      element.removeEventListener('pointerenter', onEnter);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
      element.removeEventListener('pointerdown', onDown);
      element.removeEventListener('pointerup', onUp);
      if (this.frame) {
        cancelAnimationFrame(this.frame);
      }
      this.renderer.removeStyle(element, 'transform');
      this.renderer.removeStyle(element, 'scale');
    });
  }

  private schedule(element: HTMLElement): void {
    if (this.frame) {
      return;
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      if (this.pending) {
        this.renderer.setStyle(
          element,
          'transform',
          `translate3d(${this.pending.x}px, ${this.pending.y}px, 0)`,
        );
      } else {
        this.renderer.removeStyle(element, 'transform');
      }
    });
  }
}
