import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { projects } from '../../data/projects.data';
import { Magnetic } from '../../shared/directives/magnetic/magnetic';
import { Reveal } from '../../shared/directives/reveal/reveal';
import { ProjectVisual } from '../../shared/ui/project-visual/project-visual';

@Component({
  selector: 'app-case-study',
  imports: [RouterLink, Reveal, ProjectVisual, Magnetic],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudy {
  private readonly route = inject(ActivatedRoute);
  private readonly pageTitle = inject(Title);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  protected readonly project = computed(() => projects.find((item) => item.slug === this.slug()));

  constructor() {
    effect(() => {
      const project = this.project();
      this.pageTitle.setTitle(
        project ? `${project.title} — Case Study | Talha Jubayer` : 'Case study not found | Talha Jubayer',
      );
    });
  }
}
