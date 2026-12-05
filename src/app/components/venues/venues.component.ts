import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VenueDetail, WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-venues',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './venues.component.html',
  styleUrls: ['./venues.component.scss']
})
export class VenuesComponent {
  readonly config = WEDDING_CONFIG;
  readonly selectedVenueId = signal<string>('moonlight-hall');
  readonly copiedVenueId = signal<string | null>(null);

  readonly currentVenue = computed<VenueDetail>(() => {
    const found = this.config.venues.find(v => v.id === this.selectedVenueId());
    return found || this.config.venues[0];
  });

  constructor(private sanitizer: DomSanitizer) {}

  selectVenue(id: string): void {
    this.selectedVenueId.set(id);
  }

  getSafeMapUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  copyAddress(venue: VenueDetail): void {
    const text = `${venue.name}, ${venue.address}, ${venue.city}`;
    navigator.clipboard.writeText(text).then(() => {
      this.copiedVenueId.set(venue.id);
      setTimeout(() => this.copiedVenueId.set(null), 2500);
    });
  }
}
