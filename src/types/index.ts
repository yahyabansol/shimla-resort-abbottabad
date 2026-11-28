export interface Room {
  id: string;
  name: string;
  tagline: string;
  description: string;
  capacity: string;
  bedType: string;
  view: string;
  size?: string;
  amenities: string[];
  image: string;
  additionalImages?: string[];
  note: string;
}

export interface AmenityItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  verified: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: 'views' | 'property' | 'rooms' | 'nature';
  alt: string;
  caption: string;
}

export interface BookingInquiry {
  id: string;
  createdAt: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  guestName: string;
  phone: string;
  email?: string;
  message?: string;
  status: 'new' | 'contacted' | 'confirmed' | 'cancelled';
}

export interface ResortContactConfig {
  resortName: string;
  phone: string;
  displayPhone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  province: string;
  country: string;
  checkInTime: string;
  checkOutTime: string;
}
