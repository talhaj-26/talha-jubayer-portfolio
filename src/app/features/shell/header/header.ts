import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ViewportObserverService } from '../../../core/services/viewport-observer.service';

interface NavLink {
  readonly label: string;
  readonly fragment: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  host: { '(document:keydown.escape)': 'closeMenu(true)' },
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly menuOpen = signal(false);
  protected readonly activeFragment = signal<string | null>(null);

  @ViewChild('toggle') private toggle?: ElementRef<HTMLButtonElement>;

  private readonly destroyRef = inject(DestroyRef);
  private readonly viewport = inject(ViewportObserverService);
  private readonly observedSections: Element[] = [];

  protected readonly links: readonly NavLink[] = [
    { label: 'About', fragment: 'about' },
    { label: 'Journey', fragment: 'journey' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Work', fragment: 'work' },
    { label: 'Contact', fragment: 'contact' },
  ];

  constructor() {
    effect(() => document.body.classList.toggle('nav-open', this.menuOpen()));

    afterNextRender(() => {
      for (const link of this.links) {
        const section = document.getElementById(link.fragment);
        if (!section) {
          continue;
        }
        this.viewport.observe(
          section,
          (visible) => {
            if (visible) {
              this.activeFragment.set(link.fragment);
            }
          },
          'nav-active',
          { threshold: 0.35 },
        );
        this.observedSections.push(section);
      }
    });

    this.destroyRef.onDestroy(() => {
      document.body.classList.remove('nav-open');
      for (const section of this.observedSections) {
        this.viewport.unobserve(section, 'nav-active');
      }
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(restoreFocus = false): void {
    const wasOpen = this.menuOpen();
    this.menuOpen.set(false);
    if (restoreFocus && wasOpen) {
      queueMicrotask(() => this.toggle?.nativeElement.focus());
    }
  }
}
