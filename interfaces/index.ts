export interface Address {
  state: string;
  city: string;
  country: string;
}

export interface Review {
  avatar: string;
  name: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  address: Address;
  rating: number;
  price: number;
  image: string;
  description: string;
  category: string[]; // Amenities
  reviews: Review[];
}


