import { useEffect, useState } from "react";
import type { DiaryEntry } from "./types";
import diaryService from "./services/diaries";
import EntriesList from "./components/EntriesList";

const App = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    diaryService.getAll().then((initialEntries) => {
      setEntries(initialEntries);
    });
  }, []);

  return (
    <div>
      <EntriesList entries={entries} />
    </div>
  );
};

export default App;
