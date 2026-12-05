import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  readonly config = WEDDING_CONFIG;
  readonly isHashtagCopied = signal<boolean>(false);

  copyHashtag(): void {
    navigator.clipboard.writeText(this.config.couple.hashtag).then(() => {
      this.isHashtagCopied.set(true);
      setTimeout(() => this.isHashtagCopied.set(false), 2500);
    });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
