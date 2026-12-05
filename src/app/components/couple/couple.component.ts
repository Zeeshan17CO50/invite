import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-couple',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './couple.component.html',
  styleUrls: ['./couple.component.scss']
})
export class CoupleComponent {
  readonly config = WEDDING_CONFIG;
}
