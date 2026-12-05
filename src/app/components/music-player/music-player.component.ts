import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../core/audio.service';
import { WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-music-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './music-player.component.html',
  styleUrls: ['./music-player.component.scss']
})
export class MusicPlayerComponent {
  readonly config = WEDDING_CONFIG;
  readonly isExpanded = signal<boolean>(false);

  constructor(public audioService: AudioService) {}

  toggleExpand(): void {
    this.isExpanded.update(v => !v);
  }
}
