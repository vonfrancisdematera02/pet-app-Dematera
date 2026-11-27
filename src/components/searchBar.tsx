import { useState } from "react";
import type { FormEvent } from "react";

interface DogSearchProps {
  onSearch: (breed: string) => void;
  loading: boolean;
}

const DogSearch = ({ onSearch, loading }: DogSearchProps) => {
  const [breed, setBreed] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(breed.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="text"
          placeholder="Breed name..."
          value={breed}
          onChange={(event) => setBreed(event.target.value)}
          disabled={loading}
          aria-label="Search dog breed"
        />

        {breed && (
          <button
            type="button"
            className="clear-button"
            onClick={() => setBreed("")}
            aria-label="Clear search"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        )}
      </div>

      <button type="submit" className="fetch-button" disabled={loading}>
        {loading ? "FINDING..." : "FETCH"}
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h11m-5-5 5 5-5 5" />
        </svg>
      </button>
    </form>
  );
};

export default DogSearch;