export interface Studio {
  id: string;
  name: string;
  type: 'natural' | 'cyberpunk' | 'gothic' | 'white';
  typeName: string;
  description: string;
  imageUrl: string;
  features: string[];
  hourlyCost: number; // Hours deducted from subscription
}

export interface Booking {
  id: string;
  studioId: string;
  studioName: string;
  studioImage: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // "10:00 - 12:00" etc
  hours: number;
  equipment: string[];
  googleSynced: boolean;
}

export interface Equipment {
  id: string;
  name: string;
  cost: string;
  description: string;
}

export interface Subscription {
  planName: string;
  maxHours: number;
  usedHours: number;
  billingDate: string;
  price: string;
}
