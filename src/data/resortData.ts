import type { Room, AmenityItem, GalleryImage, ResortContactConfig } from '../types';

export const RESORT_CONFIG: ResortContactConfig = {
  resortName: 'Shimla Resort',
  phone: '+92 344 0019053',
  displayPhone: '+92 344 0019053',
  whatsapp: '923440019053',
  email: 'inquiries@shimlaresort.pk',
  address: 'Shimla Hill Tract, Abbottabad',
  city: 'Abbottabad',
  province: 'Khyber Pakhtunkhwa',
  country: 'Pakistan',
  checkInTime: '02:00 PM',
  checkOutTime: '12:00 PM',
};

export const RESORT_ROOMS: Room[] = [
  {
    id: 'deluxe-valley',
    name: 'Deluxe Valley View Room',
    tagline: 'Quiet comfort with panoramic pine-covered mountain vistas',
    description:
      'Features large picture windows opening to sweeping views of the Abbottabad hills. Designed with natural warm tones, a plush king bed, dedicated seating area, and crisp mountain breeze.',
    capacity: '2 Guests',
    bedType: '1 King Bed',
    view: 'Valley & Pine Forest View',
    size: '320 sq. ft.',
    amenities: [
      'Private Balcony / Window View',
      'En-Suite Bathroom & Hot Water',
      'Room Heating during Chilly Nights',
      'Complimentary Wi-Fi',
      'Tea & Coffee Service',
      'Flat-Screen Television',
    ],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    ],
    note: 'Rates are confirmed directly by resort management depending on season and duration of stay.',
  },
  {
    id: 'executive-mountain-suite',
    name: 'Executive Mountain Suite',
    tagline: 'Expansive living space with premium ridge outlook',
    description:
      'A refined suite featuring an extended sitting lounge, wooden accents, and uninterrupted perspectives across the misty mountain ridges. Ideal for travelers seeking extra space and quiet relaxation.',
    capacity: '2 to 3 Guests',
    bedType: '1 King Bed + Daybed',
    view: 'High-Ridge Mountain Panorama',
    size: '460 sq. ft.',
    amenities: [
      'Panoramic Balcony Seating',
      'Dedicated Living & Lounge Area',
      'Spacious Modern En-Suite Bath',
      'High-Speed Wi-Fi',
      'Hot Shower & Winter Heating',
      'Daily Housekeeping',
    ],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    note: 'Special long-weekend and family packages available upon direct inquiry.',
  },
  {
    id: 'family-pine-villa',
    name: 'Family Pine Cottage / Villa Suite',
    tagline: 'Private multi-room sanctuary for families and traveling groups',
    description:
      'Crafted specifically for families visiting the hills. Offers two connected sleeping quarters, a spacious communal living room, easy terrace garden access, and complete privacy amidst pine trees.',
    capacity: '4 to 6 Guests',
    bedType: '2 King Beds + Additional Bedding Available',
    view: 'Private Garden & Valley Vista',
    size: '680 sq. ft.',
    amenities: [
      'Two Separate Bedchambers',
      'Family Living Room & Dining Nook',
      'Dual En-Suite Bathrooms',
      'Direct Lawn & Terrace Access',
      'Full Heating & 24/7 Hot Water',
      'In-Room Family Dining Service',
    ],
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    ],
    note: 'Advance booking is recommended for weekends, national holidays, and summer vacation months.',
  },
];

export const RESORT_AMENITIES: AmenityItem[] = [
  {
    id: 'parking',
    iconName: 'Car',
    title: 'Free On-Site Private Parking',
    description: 'Safe, dedicated parking spaces on the property grounds with easy vehicular access from Abbottabad roads.',
    verified: true,
  },
  {
    id: 'scenery',
    iconName: 'Mountain',
    title: 'Scenic Mountain & Pine Views',
    description: 'Breathtaking valley vistas of the Abbottabad hills, pine tree ridges, and misty morning mountain horizons.',
    verified: true,
  },
  {
    id: 'heating',
    iconName: 'Flame',
    title: '24/7 Hot Water & Room Heating',
    description: 'Continuous geyser hot water in en-suite bathrooms and room heating arrangements for cold mountain nights.',
    verified: true,
  },
  {
    id: 'wifi',
    iconName: 'Wifi',
    title: 'Complimentary Wi-Fi',
    description: 'Wireless internet connectivity throughout rooms and guest common lounges for staying in touch.',
    verified: true,
  },
  {
    id: 'terrace',
    iconName: 'Coffee',
    title: 'Open Terraces & Garden Lawn',
    description: 'Peaceful outdoor seating areas to enjoy morning chai, mountain air, and peaceful evening sunsets.',
    verified: true,
  },
  {
    id: 'dining',
    iconName: 'UtensilsCrossed',
    title: 'Fresh Local Dining & Breakfast',
    description: 'Freshly prepared traditional Pakistani breakfast, warm karak chai, and freshly made dinner available upon order.',
    verified: true,
  },
  {
    id: 'caretaker',
    iconName: 'Clock',
    title: 'Attentive Caretaker Assistance',
    description: 'Warm local hospitality with dedicated caretakers on property to assist with luggage, queries, and check-in.',
    verified: true,
  },
  {
    id: 'backup',
    iconName: 'Zap',
    title: 'Power Generator Backup',
    description: 'Secondary power backup systems to ensure essential lighting and comfort remain uninterrupted.',
    verified: true,
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g-1',
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85',
    title: 'Pine Hills of Abbottabad',
    category: 'views',
    alt: 'Serene pine-covered hills and morning mist in the Abbottabad region',
    caption: 'Atmospheric morning mist drifting through the pine ridges of Abbottabad.',
  },
  {
    id: 'g-2',
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85',
    title: 'Resort Grounds & Architecture',
    category: 'property',
    alt: 'Mountain lodge exterior with stone and timber craftsmanship',
    caption: 'Quiet mountain architecture harmonizing with the natural hillside terrain.',
  },
  {
    id: 'g-3',
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    title: 'Deluxe Guest Room',
    category: 'rooms',
    alt: 'Warm and inviting bedroom with valley window light',
    caption: 'Spacious guest rooms designed for quiet relaxation and mountain slumber.',
  },
  {
    id: 'g-4',
    src: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85',
    title: 'Pine Forest Trail',
    category: 'nature',
    alt: 'Sunlight filtering through dense pine trees on a mountain trail',
    caption: 'Crisp mountain walking paths lined with Himalayan pines surrounding the property.',
  },
  {
    id: 'g-5',
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
    title: 'Scenic Outdoor Terrace',
    category: 'property',
    alt: 'Terrace seating overlooking green mountains and blue skies',
    caption: 'Terrace garden with expansive horizons, perfect for afternoon tea.',
  },
  {
    id: 'g-6',
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
    title: 'Executive Suite Interior',
    category: 'rooms',
    alt: 'Elegantly appointed bedroom suite with clean linen and wood details',
    caption: 'Refined interiors with warm timber touches and generous daylight.',
  },
  {
    id: 'g-7',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    title: 'Sunset over Hazara Mountains',
    category: 'views',
    alt: 'Golden sunset over mountain peaks and valleys in Khyber Pakhtunkhwa',
    caption: 'Golden hour illuminating the surrounding mountain ranges of Khyber Pakhtunkhwa.',
  },
  {
    id: 'g-8',
    src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    title: 'Family Suite Accommodation',
    category: 'rooms',
    alt: 'Comfortable family cottage room with scenic mountain views',
    caption: 'Spacious accommodation offering comfort for families traveling together.',
  },
];

export const NEARBY_ATTRACTIONS = [
  {
    name: 'Shimla Hill Viewpoint',
    distance: '5 mins drive / scenic walk',
    description: 'The iconic viewpoint offering 360-degree vistas of Abbottabad valley, Cantonment, and surrounding ridges.',
  },
  {
    name: 'Ilyasi Mosque & Spring',
    distance: '15 mins drive',
    description: 'Historic white-domed mosque famous for natural fresh cold springs and Abbottabad’s renowned hot pakoras.',
  },
  {
    name: 'Thandiani Hill Station',
    distance: '45 mins drive',
    description: 'Breathtaking 2,750m high hill ridge surrounded by dense pine groves and crisp alpine air.',
  },
  {
    name: 'Nathiagali & Galiyat Tract',
    distance: '55 mins drive',
    description: 'Scenic highway traversing lush forests, hiking trails like Pipeline Track, and Mukshpuri Peak base.',
  },
];
