import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Project } from '../../../../core/models/project.model';
import { projects } from '../../../../data/projects.data';
import { Magnetic } from '../../../../shared/directives/magnetic/magnetic';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { ProjectVisual } from '../../../../shared/ui/project-visual/project-visual';

@Component({
  selector: 'app-projects',
  imports: [Reveal, SectionHeading, ProjectVisual, Magnetic],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects = projects;

  protected sourceLabel(project: Project): string {
    const url = project.liveDemo ?? project.repository;
    if (!url) {
      return 'github.com';
    }
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return 'github.com';
    }
  }
}
