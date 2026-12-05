import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryItem, WEDDING_CONFIG } from '../../core/wedding-data';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {
  readonly config = WEDDING_CONFIG;
  readonly activeCategory = signal<string>('all');
  readonly selectedImage = signal<GalleryItem | null>(null);

  get filteredGallery(): GalleryItem[] {
    const cat = this.activeCategory();
    if (cat === 'all') {
      return this.config.gallery;
    }
    return this.config.gallery.filter(item => item.category === cat);
  }

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
  }

  openLightbox(item: GalleryItem): void {
    this.selectedImage.set(item);
  }

  closeLightbox(): void {
    this.selectedImage.set(null);
  }

  nextImage(): void {
    const current = this.selectedImage();
    if (!current) return;
    const items = this.filteredGallery;
    const idx = items.findIndex(i => i.id === current.id);
    const nextIdx = (idx + 1) % items.length;
    this.selectedImage.set(items[nextIdx]);
  }

  prevImage(): void {
    const current = this.selectedImage();
    if (!current) return;
    const items = this.filteredGallery;
    const idx = items.findIndex(i => i.id === current.id);
    const prevIdx = (idx - 1 + items.length) % items.length;
    this.selectedImage.set(items[prevIdx]);
  }

  onImgError(event: Event): void {
    const target = event.target as HTMLImageElement;
    const fallback = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80';
    if (target && target.src !== fallback) {
      target.src = fallback;
    }
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (!this.selectedImage()) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.nextImage();
    if (event.key === 'ArrowLeft') this.prevImage();
  }
}
