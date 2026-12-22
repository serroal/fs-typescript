export type Weather = "sunny" | "rainy" | "cloudy" | "stormy" | "windy";

export type Visibility = "great" | "good" | "ok" | "poor";

export interface DiaryEntry {
  id: string;
  weather: Weather;
  visibility: Visibility;
  date: string;
  comment?: string;
}

export type NewDiaryEntry = Omit<DiaryEntry, "id">;
