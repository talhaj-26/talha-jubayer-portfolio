import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { profile } from '../../../../data/profile.data';
import { Magnetic } from '../../../../shared/directives/magnetic/magnetic';
import { SocialIcon } from '../../../../shared/ui/social-icon/social-icon';

@Component({
  selector: 'app-contact',
  imports: [SocialIcon, Magnetic],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly profile = profile;
  protected readonly copyState = signal<'idle' | 'copied' | 'error'>('idle');

  private readonly destroyRef = inject(DestroyRef);
  private resetTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.resetTimer) {
        clearTimeout(this.resetTimer);
      }
    });
  }

  protected async copyEmail(): Promise<void> {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(this.profile.email);
      this.copyState.set('copied');
    } catch {
      this.copyState.set('error');
    }

    if (this.resetTimer) {
      clearTimeout(this.resetTimer);
    }
    this.resetTimer = setTimeout(() => this.copyState.set('idle'), 2500);
  }
}
