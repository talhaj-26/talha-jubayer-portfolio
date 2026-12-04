import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-social-icon',
  templateUrl: './social-icon.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialIcon {
  readonly label = input.required<string>();
}
