import type { Dog, BreedListResponse } from "../breeds/dogs";
import { getBreedDescription } from "../data/descriptions";

const API_URL = "https://dog.ceo/api";

const getBreedName = (imageUrl: string): string => {
  const match = imageUrl.match(/\/breeds\/([^/]+)\//);

  if (!match) return "Unknown Breed";

  const parts = match[1].split("-");
  const breed = parts[0];
  const subBreed = parts.slice(1).join(" ");

  const name = subBreed ? `${subBreed} ${breed}` : breed;

  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const createDog = (image: string): Dog => {
  const breed = getBreedName(image);

  return {
    breed,
    image,
    description: getBreedDescription(breed),
  };
};

export const fetchRandomDog = async (): Promise<Dog> => {
  const response = await fetch(`${API_URL}/breeds/image/random`);

  if (!response.ok) {
    throw new Error("Unable to fetch a random dog.");
  }

  const data = await response.json();

  return createDog(data.message);
};

export const fetchDogByBreed = async (searchBreed: string): Promise<Dog> => {
  const response = await fetch(`${API_URL}/breeds/list/all`);

  if (!response.ok) {
    throw new Error("Unable to load the dog breed list.");
  }

  const data: BreedListResponse = await response.json();

  const search = searchBreed.toLowerCase().trim();

  for (const [breed, subBreeds] of Object.entries(data.message)) {
    if (breed === search && subBreeds.length === 0) {
      const imageResponse = await fetch(
        `${API_URL}/breed/${breed}/images/random`
      );

      if (!imageResponse.ok) {
        throw new Error("Unable to fetch this dog breed.");
      }

      const imageData = await imageResponse.json();
      return createDog(imageData.message);
    }

    if (subBreeds.includes(search)) {
      const imageResponse = await fetch(
        `${API_URL}/breed/${breed}/${search}/images/random`
      );

      if (!imageResponse.ok) {
        throw new Error("Unable to fetch this dog breed.");
      }

      const imageData = await imageResponse.json();
      return createDog(imageData.message);
    }
  }

  throw new Error("Breed not found. Please try another dog breed.");
};