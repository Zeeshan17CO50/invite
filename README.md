# 👑 Royal Mughal × Ivory Champagne Wedding Website

A luxury Indian royal wedding web invitation built with **Angular (Standalone Architecture)**, SCSS, responsive design, and tailored for deployment on **Vercel**.

---

## 🎨 Theme & Aesthetic
- **Palette**: Ivory Champagne (`#FAF5EB`), Imperial Gold Metallic (`#C5A059`, `#D4AF37`), Royal Wine (`#3D121F`), Emerald accents.
- **Motifs**: Mughal cusped mihrab arches, jaali lattice geometry, royal seal wax emblem, and stardust/rose petals.
- **Typography**: `Cinzel` (Royal Roman/Imperial), `Playfair Display` (Classic Serif), `Great Vibes` (Royal Calligraphy), `Montserrat` (Clean Modern Sans).

---

## ✨ Features Included
1. **Interactive Golden Envelope Opening Animation**: 3D folding flap with wax seal emblem that breaks upon user tap, revealing the royal parchment letter and automatically triggering romantic wedding music.
2. **Floating Romantic Music Player**: Glassmorphic champagne vinyl player with rotating disc, equalizer wave, play/pause, volume toggle, and Web Audio API synthesizer.
3. **Royal Mughal Hero Section**: Cusped arch frame, couple titles, wedding date, auspicious Muhurat time, and live countdown timer.
4. **Couple's Story**: Groom & Bride portrait cards with royal borders, parentage blessings, and heartfelt personal bios.
5. **Celebrations Timeline**: Detailed cards for Haldi, Mehendi & Sangeet, Royal Baraat & Shaadi, and Walima Reception with dress codes and "Add to Google Calendar" buttons.
6. **Curated Photo Gallery**: Responsive grid with categories and full-screen lightbox image zoom.
7. **Palace Venues & Google Maps**: Interactive Google Map embed, venue address, valet parking info, and direct GPS directions.
8. **WhatsApp RSVP Integration**: Interactive RSVP form that automatically generates a formatted WhatsApp message to the family desk.
9. **Share on WhatsApp**: One-click button to share the wedding website link and formal invitation with family and friends.
10. **Digital QR Code Pass**: Scannable royal pass for guests to access directions on smartphones or print/save as keepsake.

---

## 🏛️ Component Architecture
```
src/app/
├── core/
│   ├── wedding-data.ts          # Centralized configuration (Names, Dates, Venues, WhatsApp, Events)
│   └── audio.service.ts         # Royal music player service (HTML5 Audio + Web Audio Synth)
└── components/
    ├── royal-envelope/          # 3D interactive golden envelope & letter reveal
    ├── navbar/                  # Sticky champagne glassmorphism navigation
    ├── hero/                    # Mughal arch, couple names & live countdown
    ├── couple/                  # Groom & Bride royal cards & blessings
    ├── timeline/                # Haldi, Sangeet, Shaadi & Walima itinerary
    ├── gallery/                 # Photo moments & lightbox modal
    ├── venues/                  # Google Maps embed & directions
    ├── whatsapp-rsvp/           # Digital RSVP & WhatsApp message generator
    ├── qr-pass/                 # Scannable wedding QR pass & printable ticket
    ├── music-player/            # Floating champagne vinyl player
    └── footer/                  # Monogram crest, wedding hashtag & acknowledgments
```

---

## 🚀 Quick Start Guide

### 1. Run Development Server
```bash
npm start
```
Open [http://localhost:4200](http://localhost:4200) in your browser.

### 2. Compile Production Build
```bash
npm run build
```
The compiled output is generated in `dist/brother-wedding/browser`.

---

## ✏️ How to Customize for Your Brother's Wedding

Everything is centralized in one single configuration file:
👉 [src/app/core/wedding-data.ts](file:///c:/Users/user/OneDrive/Desktop/brother-wedding/src/app/core/wedding-data.ts)

1. **Couple Names & Parents**:
   Update `config.couple.groom` and `config.couple.bride`.
2. **Wedding Date & Time**:
   Update `config.date.targetIso` (e.g. `'2026-12-18T18:00:00'`) and `config.date.displayDate`.
3. **WhatsApp Number**:
   Update `config.whatsapp.organizerNumber` with the phone number with country code (e.g. `'919876543210'`).
4. **Events & Venues**:
   Edit `config.timeline` and `config.venues` with your actual dates, timings, dress codes, and Google Maps links.
5. **Custom Music**:
   Drop your brother's favorite MP3 into `public/assets/audio/wedding-instrumental.mp3`.

---

## ☁️ Free Vercel Deployment Guide

### Option A: Deploy via GitHub (Recommended)
1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Brother's Royal Wedding Website"
   git remote add origin https://github.com/your-username/brother-wedding.git
   git push -u origin main
   ```
2. Go to [https://vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Vercel automatically reads `vercel.json` and sets:
   - **Framework Preset**: Angular
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist/brother-wedding/browser`
5. Click **"Deploy"** — Your website is live with a free custom SSL domain!

### Option B: Deploy using Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the CLI prompts and select production deploy (`vercel --prod`).
