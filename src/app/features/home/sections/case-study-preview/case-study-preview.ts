import { ChangeDetectionStrategy, Component } from '@angular/core';
import { featuredProject } from '../../../../data/projects.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { ProjectVisual } from '../../../../shared/ui/project-visual/project-visual';

@Component({
  selector: 'app-case-study-preview',
  imports: [Reveal, SectionHeading, ProjectVisual],
  templateUrl: './case-study-preview.html',
  styleUrl: './case-study-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyPreview {
  protected readonly project = featuredProject;
}
