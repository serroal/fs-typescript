import { useEffect, useState } from "react";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import diaryService from "./services/diaries";
import EntriesList from "./components/EntriesList";
import EntryForm from "./components/EntryForm";

const App = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);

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
      console.log(error);
    }
  };

  return (
    <div>
      <EntryForm createEntry={createEntry} />
      <EntriesList entries={entries} />
    </div>
  );
};

export default App;
