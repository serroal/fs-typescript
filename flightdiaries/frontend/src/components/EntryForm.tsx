import { useState } from "react";
import type { NewDiaryEntry, Visibility, Weather } from "../types";

interface EntryFormProps {
  createEntry: (newEntry: NewDiaryEntry) => void;
  error: string | null;
}

const visibilityOptions: Visibility[] = ["great", "good", "ok", "poor"];
const weatherOptions: Weather[] = [
  "sunny",
  "rainy",
  "cloudy",
  "stormy",
  "windy",
];

const EntryForm = ({ createEntry, error }: EntryFormProps) => {
  const [date, setDate] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("great");
  const [weather, setWeather] = useState<Weather>("sunny");
  const [comment, setComment] = useState("");

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    createEntry({ date, visibility, weather, comment });
    setDate("");
    setVisibility("great");
    setWeather("sunny");
    setComment("");
  };

  return (
    <div>
      <h3>Add new entry</h3>
      {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            {" "}
            date
            <input
              type="date"
              name="date"
              value={date}
              onChange={({ target }) => setDate(target.value)}
            />
          </label>
        </div>
        <div>
          <span style={{ marginRight: 10 }}>visibility</span>
          {visibilityOptions.map((option) => (
            <label key={option}>
              {option}
              <input
                type="radio"
                name="visibility"
                value={option}
                checked={visibility === option}
                onChange={() => setVisibility(option)}
              />
            </label>
          ))}
        </div>
        <div>
          <span style={{ marginRight: 10 }}>weather</span>
          {weatherOptions.map((option) => (
            <label key={option}>
              {option}
              <input
                type="radio"
                name="weather"
                value={option}
                checked={weather === option}
                onChange={() => setWeather(option)}
              />
            </label>
          ))}
        </div>
        <div>
          <label>
            {" "}
            comment
            <input
              name="comment"
              value={comment}
              onChange={({ target }) => setComment(target.value)}
            />
          </label>
        </div>
        <div>
          <button>add</button>
        </div>
      </form>
    </div>
  );
};

export default EntryForm;
