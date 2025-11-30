import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Ocean Breeze",
    address: {
      state: "Seminyak",
      city: "Bali",
      country: "Indonesia",
    },
    rating: 4.8,
    price: 250,
    image: "/assets/villa.jpg", // Ensure you have a placeholder image in public/assets or use an external URL
    description: "Experience luxury in this stunning ocean-front villa...",
    category: ["Pool", "WiFi", "Kitchen", "Parking", "AC"],
    reviews: [
      {
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "John Doe",
        rating: 5,
        comment: "Amazing place! Highly recommend.",
      },
      {
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        name: "Jane Smith",
        rating: 4,
        comment: "Beautiful views, but the wifi was slow.",
      },
    ],
  },
 
];



