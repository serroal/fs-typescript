import type { DiaryEntry } from "../types";
import Entry from "./Entry";

interface EntriesListProps {
  entries: DiaryEntry[];
}

const EntriesList = ({ entries }: EntriesListProps) => {
  return (
    <div>
      <h3>Diary Entries</h3>
      <div>
        {entries.map((entry) => (
          <Entry key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
};

export default EntriesList;
