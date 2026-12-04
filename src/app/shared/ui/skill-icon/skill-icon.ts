import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkillGroupIcon } from '../../../core/models/profile.model';

@Component({
  selector: 'app-skill-icon',
  templateUrl: './skill-icon.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillIcon {
  readonly icon = input.required<SkillGroupIcon>();
}
