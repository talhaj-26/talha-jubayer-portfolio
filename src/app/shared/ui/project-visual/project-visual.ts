import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-project-visual',
  templateUrl: './project-visual.html',
  styleUrl: './project-visual.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectVisual {
  readonly project = input.required<Project>();

  protected readonly initials = computed(() =>
    this.project()
      .title.split(' ')
      .map((word) => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  );
}
