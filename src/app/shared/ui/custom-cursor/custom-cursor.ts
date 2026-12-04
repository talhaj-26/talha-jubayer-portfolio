import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { hasFinePointer, prefersReducedMotion } from '../../../core/utils/motion';

@Component({
  selector: 'app-custom-cursor',
  templateUrl: './custom-cursor.html',
  styleUrl: './custom-cursor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomCursor {
  protected readonly enabled = signal(false);
  protected readonly label = signal<string | null>(null);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private frame = 0;
  private rippleTimer?: ReturnType<typeof setTimeout>;
  private targetX = 0;
  private targetY = 0;
  private ringX = 0;
  private ringY = 0;
  private started = false;

  constructor() {
    if (!hasFinePointer() || prefersReducedMotion()) {
      return;
    }

    const element = this.host.nativeElement;
    this.enabled.set(true);
    element.classList.add('custom-cursor--active');
    document.body.classList.add('has-custom-cursor');

    const onMove = (event: PointerEvent): void => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) {
        element.classList.add('custom-cursor--hidden');
        this.stop();
        return;
      }
      element.classList.remove('custom-cursor--hidden');
      this.targetX = event.clientX;
      this.targetY = event.clientY;
      if (!this.started) {
        this.ringX = this.targetX;
        this.ringY = this.targetY;
        this.started = true;
      }
      element.style.setProperty('--cursor-x', `${this.targetX}px`);
      element.style.setProperty('--cursor-y', `${this.targetY}px`);
      this.start();
    };

    const onOver = (event: PointerEvent): void => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, [data-cursor="interactive"]');
      element.classList.toggle('custom-cursor--interactive', Boolean(interactive));
      const label = target?.closest<HTMLElement>('[data-cursor-label]')?.dataset['cursorLabel'];
      if (this.label() !== (label ?? null)) {
        this.label.set(label ?? null);
      }
    };

    const onDown = (): void => {
      element.classList.add('custom-cursor--clicked');
      if (this.rippleTimer) {
        clearTimeout(this.rippleTimer);
      }
      this.rippleTimer = setTimeout(() => {
        element.classList.remove('custom-cursor--clicked');
      }, 260);
    };

    const onLeave = (): void => {
      element.classList.add('custom-cursor--hidden');
      this.stop();
    };
    const onEnter = (): void => element.classList.remove('custom-cursor--hidden');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    this.destroyRef.onDestroy(() => {
      this.stop();
      if (this.rippleTimer) {
        clearTimeout(this.rippleTimer);
      }
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.body.classList.remove('has-custom-cursor');
    });
  }

  private start(): void {
    if (!this.frame) {
      this.frame = requestAnimationFrame(() => this.tick());
    }
  }

  private stop(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
  }

  private tick(): void {
    this.frame = 0;
    this.ringX += (this.targetX - this.ringX) * 0.2;
    this.ringY += (this.targetY - this.ringY) * 0.2;
    const element = this.host.nativeElement;
    element.style.setProperty('--cursor-ring-x', `${this.ringX}px`);
    element.style.setProperty('--cursor-ring-y', `${this.ringY}px`);

    const distance = Math.hypot(this.targetX - this.ringX, this.targetY - this.ringY);
    if (distance > 0.4) {
      this.start();
    }
  }
}
