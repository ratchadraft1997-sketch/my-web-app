export interface TripPlaceItem {
  id: string;
  placeId: string;
  placeSlug: string;
  placeName: string;
  coverImage: string;
  categoryName?: string;
  categoryIcon?: string;
  district?: string;
  timeSlot?: string;
  note?: string;
  googleMapsUrl?: string;
}

export interface TripPlan {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  duration: string;
  tags: string[];
  estimatedBudget?: string;
  bestTimeToVisit?: string;
  items: TripPlaceItem[];
  createdAt: string;
  updatedAt: string;
}

