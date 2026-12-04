import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { ViewportObserverService } from '../../../core/services/viewport-observer.service';
import { hasFinePointer, prefersReducedMotion } from '../../../core/utils/motion';

interface Particle {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly phase: number;
  offsetX: number;
  offsetY: number;
}

@Component({
  selector: 'app-ambient-background',
  templateUrl: './ambient-background.html',
  styleUrl: './ambient-background.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AmbientBackground {
  protected readonly ready = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly viewport = inject(ViewportObserverService);

  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private width = 0;
  private height = 0;
  private dpr = 1;
  private targetX = -1000;
  private targetY = -1000;
  private pointerX = -1000;
  private pointerY = -1000;
  private frame = 0;
  private hidden = false;
  private emphasis = false;
  private readonly finePointer = hasFinePointer() && !prefersReducedMotion();
  private readonly observed: Element[] = [];

  constructor() {
    this.ready.set(true);

    if (!this.finePointer) {
      return;
    }

    afterNextRender(() => {
      this.canvas = this.host.nativeElement.querySelector<HTMLCanvasElement>('.ambient__canvas');
      this.context = this.canvas?.getContext('2d', { alpha: true }) ?? null;
      if (!this.canvas || !this.context) {
        return;
      }

      this.resize();
      this.observeEmphasisSections();
      this.draw(0);

      if (!this.finePointer) {
        return;
      }

      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
      window.addEventListener('resize', this.resize, { passive: true });
      document.addEventListener('visibilitychange', this.onVisibilityChange);

      this.destroyRef.onDestroy(() => {
        this.stop();
        window.removeEventListener('pointermove', this.onPointerMove);
        window.removeEventListener('resize', this.resize);
        document.removeEventListener('visibilitychange', this.onVisibilityChange);
        for (const element of this.observed) {
          this.viewport.unobserve(element, 'ambient-emphasis');
        }
      });
    });
  }

  private readonly resize = (): void => {
    if (!this.canvas || !this.context) {
      return;
    }
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.finePointer ? 1.5 : 1);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.createParticles();
    if (!this.frame) {
      this.draw(0);
    }
  };

  private createParticles(): void {
    const count = this.width >= 1200 ? 34 : this.width >= 768 ? 18 : 0;
    if (this.particles.length === count) {
      return;
    }
    this.particles = Array.from({ length: count }, (_, index) => {
      const seed = (index * 97) % 360;
      return {
        x: ((index * 73) % 100) / 100,
        y: ((index * 41) % 100) / 100,
        radius: 0.7 + ((index % 5) * 0.14),
        phase: (seed * Math.PI) / 180,
        offsetX: 0,
        offsetY: 0,
      };
    });
  }

  private observeEmphasisSections(): void {
    for (const id of ['hero', 'work']) {
      const section = document.getElementById(id);
      if (!section) {
        continue;
      }
      this.viewport.observe(
        section,
        (visible) => {
          this.emphasis = visible;
          if (!this.frame) {
            this.draw(0);
          }
        },
        'ambient-emphasis',
        { threshold: 0.25 },
      );
      this.observed.push(section);
    }
  }

  private readonly onPointerMove = (event: PointerEvent): void => {
    this.targetX = event.clientX;
    this.targetY = event.clientY;
    if (this.targetX < 0 && this.pointerX < 0) {
      this.pointerX = this.targetX;
      this.pointerY = this.targetY;
    }
    this.start();
  };

  private readonly onVisibilityChange = (): void => {
    this.hidden = document.hidden;
    if (this.hidden) {
      this.stop();
    } else {
      this.start();
    }
  };

  private start(): void {
    if (this.frame || this.hidden || !this.finePointer) {
      return;
    }
    this.frame = requestAnimationFrame((time) => this.render(time));
  }

  private stop(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
  }

  private render(time: number): void {
    this.frame = 0;
    this.draw(time);
    this.frame = requestAnimationFrame((next) => this.render(next));
  }

  private draw(time: number): void {
    const context = this.context;
    if (!context) {
      return;
    }

    context.clearRect(0, 0, this.width, this.height);

    const glowX = this.finePointer && this.pointerX >= 0 ? this.pointerX : this.width * 0.72;
    const glowY = this.finePointer && this.pointerY >= 0 ? this.pointerY : this.height * 0.28;
    const strength = this.emphasis ? 0.085 : 0.045;
    const glow = context.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(360, this.width * 0.42));
    glow.addColorStop(0, `rgba(200, 166, 107, ${strength})`);
    glow.addColorStop(0.55, `rgba(200, 166, 107, ${strength * 0.35})`);
    glow.addColorStop(1, 'rgba(200, 166, 107, 0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, this.width, this.height);

    if (!this.finePointer || !this.particles.length) {
      return;
    }

    this.pointerX += (this.targetX - this.pointerX) * 0.075;
    this.pointerY += (this.targetY - this.pointerY) * 0.075;

    for (const particle of this.particles) {
      const baseX = particle.x * this.width;
      const baseY = particle.y * this.height;
      const driftX = Math.sin(time / 4200 + particle.phase) * 8;
      const driftY = Math.cos(time / 5200 + particle.phase) * 8;

      let influence = 0;
      if (this.pointerX >= 0) {
        const dx = baseX - this.pointerX;
        const dy = baseY - this.pointerY;
        const distance = Math.hypot(dx, dy);
        if (distance > 1 && distance < 170) {
          influence = (1 - distance / 170) * 7;
          particle.offsetX = (dx / distance) * influence;
          particle.offsetY = (dy / distance) * influence;
        } else {
          particle.offsetX *= 0.94;
          particle.offsetY *= 0.94;
        }
      }

      context.beginPath();
      context.arc(
        baseX + driftX + particle.offsetX,
        baseY + driftY + particle.offsetY,
        particle.radius,
        0,
        Math.PI * 2,
      );
      context.fillStyle = 'rgba(233, 237, 244, 0.16)';
      context.fill();
    }
  }
}

