import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-whatsapp-rsvp',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './whatsapp-rsvp.component.html',
  styleUrls: ['./whatsapp-rsvp.component.scss']
})
export class WhatsappRsvpComponent {
  readonly config = WEDDING_CONFIG;

  // Form Model
  guestName = '';
  attendanceStatus = 'attending'; // 'attending' | 'declined'
  guestCount = 2;
  selectedEvents = 'Grand Walima Reception (Sunday, Dec 27, 2026)';
  wishes = '';

  readonly isSent = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  sendRsvpWhatsApp(): void {
    if (!this.guestName.trim()) {
      this.errorMessage.set('Please enter your name before sending RSVP.');
      return;
    }
    this.errorMessage.set('');

    const statusText = this.attendanceStatus === 'attending' 
      ? '✨ Joyfully Accepting with Pleasure' 
      : '🕊️ Regretfully Declining (Sending Prayers & Blessings)';

    const message = 
`👑 *ROYAL WEDDING RSVP* 👑
_The Celebrations of ${this.config.couple.groom.name} & ${this.config.couple.bride.name}_

Dear ${this.config.whatsapp.organizerName},

*Status:* ${statusText}
*Guest Name:* ${this.guestName.trim()}
*Total Guests Attending:* ${this.attendanceStatus === 'attending' ? this.guestCount : 0}
*Functions Attending:* ${this.attendanceStatus === 'attending' ? this.selectedEvents : 'N/A'}
${this.wishes.trim() ? `*Warm Wishes / Blessings:* "${this.wishes.trim()}"` : ''}

With heartfelt regards,
${this.guestName.trim()}`;

    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${this.config.whatsapp.organizerNumber}?text=${encodedMsg}`;

    this.isSent.set(true);
    window.open(whatsappUrl, '_blank');
  }
}
