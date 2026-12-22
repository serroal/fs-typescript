import { useState } from "react";
import type { NewDiaryEntry } from "../types";

interface EntryFormProps {
  createEntry: (newEntry: NewDiaryEntry) => void;
  error: string | null;
}

const EntryForm = ({ createEntry, error }: EntryFormProps) => {
  const [date, setDate] = useState("");
  const [visibility, setVisibility] = useState("");
  const [weather, setWeather] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    createEntry({ date, visibility, weather, comment });
    setDate("");
    setVisibility("");
    setWeather("");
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
              name="date"
              value={date}
              onChange={({ target }) => setDate(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            {" "}
            visibility
            <input
              name="visibility"
              value={visibility}
              onChange={({ target }) => setVisibility(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            {" "}
            weather
            <input
              name="weather"
              value={weather}
              onChange={({ target }) => setWeather(target.value)}
            />
          </label>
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
