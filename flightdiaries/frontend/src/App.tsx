import { useEffect, useState } from "react";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import diaryService from "./services/diaries";
import EntriesList from "./components/EntriesList";
import EntryForm from "./components/EntryForm";
import axios from "axios";

interface ValidationError {
  message: string;
  error: { code: string; message: string }[];
}

const App = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then((initialEntries) => {
      setEntries(initialEntries);
    });
  }, []);

  const createEntry = async (newEntry: NewDiaryEntry) => {
    try {
      const addedEntry = await diaryService.create(newEntry);
      setEntries([...entries, addedEntry]);
    } catch (error) {
      if (axios.isAxiosError<ValidationError, Record<string, unknown>>(error)) {
        setError(
          error.response?.data.error[0].message || "There's been an error",
        );
        setTimeout(() => {
          setError(null);
        }, 5000);
      } else {
        console.error(error);
      }
    }
  };

  return (
    <div>
      <EntryForm createEntry={createEntry} error={error} />
      <EntriesList entries={entries} />
    </div>
  );
};

export default App;
