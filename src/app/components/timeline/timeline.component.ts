import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineEvent, WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss']
})
export class TimelineComponent {
  readonly config = WEDDING_CONFIG;

  addToCalendar(event: TimelineEvent): void {
    const title = encodeURIComponent(`${this.config.couple.monogram} Wedding: ${event.title}`);
    const details = encodeURIComponent(`${event.description}\nDress Code: ${event.dressCode}\nVenue: ${event.venue}`);
    const location = encodeURIComponent(`${event.venue}, ${event.address}`);
    
    // Google Calendar direct URL generator
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(googleCalUrl, '_blank');
  }
}
