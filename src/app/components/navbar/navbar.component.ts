import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WEDDING_CONFIG } from '../../core/wedding-data';
import { AudioService } from '../../core/audio.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Output() openEnvelopeRequest = new EventEmitter<void>();

  readonly config = WEDDING_CONFIG;
  readonly isMobileMenuOpen = signal<boolean>(false);

  constructor(public audioService: AudioService) {}

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  scrollToSection(id: string): void {
    this.closeMobileMenu();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  reopenInvitation(): void {
    this.closeMobileMenu();
    this.openEnvelopeRequest.emit();
  }
}
