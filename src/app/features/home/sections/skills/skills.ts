import { ChangeDetectionStrategy, Component } from '@angular/core';
import { skillGroups } from '../../../../data/skills.data';
import { Reveal } from '../../../../shared/directives/reveal/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { SkillIcon } from '../../../../shared/ui/skill-icon/skill-icon';

@Component({
  selector: 'app-skills',
  imports: [Reveal, SectionHeading, SkillIcon],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly groups = skillGroups;
}
