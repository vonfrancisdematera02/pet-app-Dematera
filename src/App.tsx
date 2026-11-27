import { useState } from "react";

import Header from "./components/header";
import DogSearch from "./components/searchBar";
import DogCard from "./components/dogCard";

import {
  fetchDogByBreed,
  fetchRandomDog,
} from "./api/dogApi";

import type { Dog } from "./breeds/dogs";

import "./App.css";

function App() {
  const [dog, setDog] = useState<Dog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (breed: string) => {
    setLoading(true);
    setError("");
    setDog(null);

    try {
      const result = breed
        ? await fetchDogByBreed(breed)
        : await fetchRandomDog();

      setDog(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero-section">
          <span className="eyebrow">OH LOOK, A DOG!</span>

          <h1>
            Warning:
            <br />
            <span>Dog Content Ahead.</span>
          </h1>

          <p className="hero-description">
            Search a breed, unleash the chaos.
          </p>

          <DogSearch onSearch={handleSearch} loading={loading} />

        </section>

        <section className="result-section">
          {loading && (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Finding...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}

          {dog && !loading && <DogCard dog={dog} />}

          {!dog && !loading && !error && (
            <div className="empty-state">
              <svg
                className="empty-icon"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <path d="M12.1 16.8c-2.2-1.6-4.1-.1-3.5 2.4.4 1.8 2.1 3.2 4.1 3.1m15.2-5.5c2.2-1.6 4.1-.1 3.5 2.4-.4 1.8-2.1 3.2-4.1 3.1M15.2 13c-1.7-2.3-4.2-1.5-4.1 1.1.1 1.9 1.4 3.4 3.3 3.8m10.4-4.9c1.7-2.3 4.2-1.5 4.1 1.1-.1 1.9-1.4 3.4-3.3 3.8M20 17.4c-4.1 0-7.3 3.4-7.3 7 0 3.2 2.4 5.2 5 4.1 1.6-.7 3-.7 4.6 0 2.6 1.1 5-.9 5-4.1 0-3.6-3.2-7-7.3-7Z" />
              </svg>
              <p>Start with a breed.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;