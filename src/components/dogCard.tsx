import type { Dog } from "../breeds/dogs";

interface DogCardProps {
  dog: Dog;
}

const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <div className="dog-image-container">
        <img
          src={dog.image}
          alt={`${dog.breed} dog`}
          className="dog-image"
        />
      </div>

      <div className="dog-information">
        <div>
          <span className="breed-label">THE BREED</span>
          <h2>{dog.breed}</h2>
          <p>{dog.description}</p>
        </div>


      </div>
    </article>
  );
};

export default DogCard;