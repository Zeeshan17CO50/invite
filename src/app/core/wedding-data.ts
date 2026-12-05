export interface TimelineEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  dressCodeColor: string;
  icon: string;
  description: string;
  mapLink: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  thumbnail: string;
  title: string;
  category: 'ceremony' | 'prewedding' | 'reception' | 'candid';
}

export interface VenueDetail {
  id: string;
  name: string;
  type: string;
  address: string;
  city: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  valetParking: boolean;
  contactPhone: string;
}

export const WEDDING_CONFIG = {
  couple: {
    groom: {
      name: 'Mr. Zeeshan',
      fullName: 'Mr. Zeeshan Siddique',
      title: 'The Groom',
      parents: 'Son of Mr. Azam Siddique',
      bio: 'A compassionate soul with dedication, warmth, and vision. Eagerly stepping into this magnificent new chapter of forever.',
      image: 'assets/images/groom.jpg',
      initial: 'Z'
    },
    bride: {
      name: 'Mrs. Shama',
      fullName: 'Mrs. Shama Khan',
      title: 'The Bride',
      parents: 'Daughter of Mr. Ishtiyaque Khan',
      bio: 'A graceful and compassionate soul. Ready to weave a tapestry of love, happiness, and shared dreams.',
      image: 'assets/images/bride.jpg',
      initial: 'S'
    },
    monogram: 'Z & S',
    hashtag: '#ZeeshanWedsShama',
    secondaryHashtag: '#RoyalSiddiqueKhanWalima'
  },
  date: {
    // Walima Reception Date: December 27, 2026, 7:30 PM IST
    targetIso: '2026-12-27T19:30:00+05:30',
    displayDate: 'Sunday, December 27, 2026',
    auspiciousTime: 'Walima Reception at 07:30 PM (Nikah: Dec 26)',
    timezone: 'Indian Standard Time (IST / UTC+5:30)',
    city: 'Mumbai, Maharashtra, India'
  },
  invitationNote: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    headerGreeting: 'In the Name of the Almighty, the Most Beneficent, the Most Merciful',
    formalInvitation: 'Mr. Azam Siddique & Family cordially request the honour of your auspicious presence and blessings on the joyous occasion of the grand Walima reception of their beloved son',
    closingWish: 'Your presence will add grace and joyous warmth to our celebrations.'
  },
  whatsapp: {
    // Organizer's WhatsApp phone number with country code
    organizerNumber: '919892278609',
    organizerName: 'Siddique & Khan Family Coordination Desk',
    websiteUrl: 'https://zeeshan-weds-shama.vercel.app'
  },
  music: {
    title: 'Wedding Nasheed',
    subtext: 'Muhammad Al Muqit • عروسة النور'
  },
  venues: [
    {
      id: 'moonlight-hall',
      name: 'Moon Light Hall',
      type: 'Grand Walima Reception Venue',
      address: 'Moon Light Hall',
      city: 'Mumbai, Maharashtra',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Moon+Light+Hall&output=embed',
      directionsUrl: 'https://share.google/ngzMtC6EogRy5prWJ',
      valetParking: true,
      contactPhone: '+91 98922 78609'
    }
  ] as VenueDetail[],
  timeline: [
    {
      id: 'haldi',
      title: 'Haldi & Floral Ubtan',
      subtitle: 'The Golden Auspicious Glow',
      date: 'Thursday, Dec 24, 2026',
      time: '10:30 AM Onwards',
      venue: 'Home',
      address: 'Home, Mumbai',
      dressCode: 'Mustard Yellow, Turmeric Gold & Floral Pastels',
      dressCodeColor: '#F3C012',
      icon: 'sparkles',
      description: 'An intimate morning filled with auspicious turmeric rituals, marigold rain, dhol beats, and heartfelt laughter.',
      mapLink: 'https://share.google/rNTSnQuanLtADmNII'
    },
    {
      id: 'mehendi-sangeet',
      title: 'Mehendi & Sangeet Raat',
      subtitle: 'A Musical Night of Henna & Beats',
      date: 'Friday, Dec 25, 2026',
      time: '07:00 PM Onwards',
      venue: 'Home',
      address: 'Home, Mumbai',
      dressCode: 'Royal Emerald Green, Teal & Mirror Work Regalia',
      dressCodeColor: '#134E35',
      icon: 'music',
      description: 'Intricate henna adornments followed by high-energy musical face-offs, family dance performances, and ghazals under the stars.',
      mapLink: 'https://share.google/rNTSnQuanLtADmNII'
    },
    {
      id: 'baraat-nikah',
      title: 'Royal Baraat & Nikah Ceremony',
      subtitle: 'The Sacred Vows & Qubool Hai',
      date: 'Saturday, Dec 26, 2026',
      time: '06:00 PM (Baraat) | 07:30 PM (Nikah Ceremony)',
      venue: 'Nikah Hall / Home',
      address: 'Mumbai, Maharashtra',
      dressCode: 'Ivory Champagne, Regal Sherwanis & Royal Anarkalis',
      dressCodeColor: '#C5A059',
      icon: 'crown',
      description: 'The royal procession and Baraat followed by the solemn Nikah recitation, signing of the Nikahnama, and blessings from elders.',
      mapLink: 'https://share.google/rNTSnQuanLtADmNII'
    },
    {
      id: 'walima-reception',
      title: 'Grand Walima Reception',
      subtitle: 'The Celebratory Feast & Royal Dawat',
      date: 'Sunday, Dec 27, 2026',
      time: '07:30 PM Onwards',
      venue: 'Moon Light Hall',
      address: 'Moon Light Hall, Mumbai',
      dressCode: 'Royal Wine, Black Velvet & Opulent Gold',
      dressCodeColor: '#3D121F',
      icon: 'wine',
      description: 'A grand celebratory evening hosted by the Siddique family at Moon Light Hall, featuring majestic culinary delicacies, toasts, and live instrumental symphony.',
      mapLink: 'https://share.google/ngzMtC6EogRy5prWJ'
    }
  ] as TimelineEvent[],
  gallery: [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80',
      title: 'Royal Mughal Arch Vignette',
      category: 'prewedding'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
      title: 'Opulent Floral Stage & Chandeliers',
      thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80',
      category: 'ceremony'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1200&q=80',
      title: 'Auspicious Candlelight & Golden Decor',
      thumbnail: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=600&q=80',
      category: 'ceremony'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80',
      title: 'Grand Dawat & Royal Reception Feast',
      thumbnail: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=600&q=80',
      category: 'reception'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
      title: 'Under the Golden Glow of Lanterns',
      thumbnail: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80',
      category: 'reception'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      title: 'Enchanted Fairy Light Celebrations',
      thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
      category: 'candid'
    }
  ] as GalleryItem[]
};
