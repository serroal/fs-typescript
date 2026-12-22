export type Weather = "Sunny" | "Rainy" | "Cloudy" | "Stormy" | "Windy";

export type Visibility = "Great" | "Good" | "Ok" | "Poor";

export interface DiaryEntry {
  id: string;
  weather: string;
  visibility: string;
  date: string;
  comment?: string;
}

export type NewDiaryEntry = Omit<DiaryEntry, "id">;
