import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnchorScrollService } from './core/services/anchor-scroll.service';
import { Footer } from './features/shell/footer/footer';
import { Header } from './features/shell/header/header';
import { AmbientBackground } from './shared/ui/ambient-background/ambient-background';
import { BackToTop } from './shared/ui/back-to-top/back-to-top';
import { CustomCursor } from './shared/ui/custom-cursor/custom-cursor';
import { ScrollProgress } from './shared/ui/scroll-progress/scroll-progress';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, CustomCursor, AmbientBackground, ScrollProgress, BackToTop],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly anchorScroll = inject(AnchorScrollService);
}
