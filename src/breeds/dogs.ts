export interface Dog {
  breed: string;
  image: string;
  description: string;
}

export interface DogApiResponse {
  message: string;
  status: string;
}

export interface BreedListResponse {
  message: Record<string, string[]>;
  status: string;
}