type Weather = "Sunny" | "Rainy" | "Cloudy" | "Stormy" | "Windy";

type Visibility = "Great" | "Good" | "Ok" | "Poor";

export interface DiaryEntry {
  id: string;
  weather: Weather;
  visibility: Visibility;
  date: string;
  comment?: string;
}

export type NewDiaryEntry = Omit<DiaryEntry, "id">;
