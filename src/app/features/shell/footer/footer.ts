import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../../data/profile.data';
import { SocialIcon } from '../../../shared/ui/social-icon/social-icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, SocialIcon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
