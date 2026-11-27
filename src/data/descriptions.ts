const breedDescriptions: Record<string, string> = {
  affenpinscher: "A small, confident dog known for its playful personality and distinctive appearance.",
  beagle: "A friendly and curious dog known for its excellent sense of smell.",
  boxer: "An energetic and loyal dog with a playful and protective personality.",
  bulldog: "A calm and friendly dog recognized for its sturdy build and gentle nature.",
  chihuahua: "A tiny dog with a big personality, known for being alert and confident.",
  dachshund: "A curious and lively dog recognized for its long body and short legs.",
  dalmatian: "An active dog famous for its unique spotted coat.",
  doberman: "An intelligent and alert dog known for its loyalty and athletic build.",
  husky: "An energetic dog recognized for its thick coat and striking appearance.",
  labrador: "A friendly and outgoing dog that is popular for its gentle temperament.",
  poodle: "An intelligent dog known for its curly coat and graceful appearance.",
  pug: "A charming little dog with a playful personality and distinctive face.",
  retriever: "A friendly and intelligent dog that enjoys companionship and activity.",
  rottweiler: "A confident and loyal dog with a strong and powerful appearance.",
  shiba: "An independent and alert dog known for its fox-like appearance.",
  shihtzu: "A small companion dog with a friendly personality and long coat.",
  terrier: "An active and curious dog group known for its energetic nature."
};

export const getBreedDescription = (breed: string): string => {
  const normalized = breed.toLowerCase().replaceAll("-", " ").trim();

  const matchingBreed = Object.keys(breedDescriptions).find((key) =>
    normalized.includes(key)
  );

  return matchingBreed
    ? breedDescriptions[matchingBreed]
    : "Discover this unique dog breed and learn more about its appearance, personality, and characteristics.";
};