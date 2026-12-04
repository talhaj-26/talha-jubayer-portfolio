import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-profile-photo',
  templateUrl: './profile-photo.html',
  styleUrl: './profile-photo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePhoto {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
}
