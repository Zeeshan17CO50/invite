import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoyalEnvelopeComponent } from './components/royal-envelope/royal-envelope.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { CoupleComponent } from './components/couple/couple.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { VenuesComponent } from './components/venues/venues.component';
import { WhatsappRsvpComponent } from './components/whatsapp-rsvp/whatsapp-rsvp.component';
import { MusicPlayerComponent } from './components/music-player/music-player.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RoyalEnvelopeComponent,
    NavbarComponent,
    HeroComponent,
    CoupleComponent,
    TimelineComponent,
    VenuesComponent,
    WhatsappRsvpComponent,
    MusicPlayerComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild(RoyalEnvelopeComponent) envelopeComp?: RoyalEnvelopeComponent;

  onEnvelopeOpened(): void {
    console.log('Royal Envelope Opened. Welcome to the celebration!');
  }

  handleOpenEnvelopeRequest(): void {
    if (this.envelopeComp) {
      this.envelopeComp.reopen();
    }
  }
}
