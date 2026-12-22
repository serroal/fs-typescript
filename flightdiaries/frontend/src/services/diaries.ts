import axios from "axios";
import type { DiaryEntry, NewDiaryEntry } from "../types";

const apiBaseUrl = "/api/diaries";

const getAll = async () => {
  const { data } = await axios.get<DiaryEntry[]>(apiBaseUrl);

  return data;
};

const create = async (newObject: NewDiaryEntry) => {
  const response = await axios.post<DiaryEntry>(apiBaseUrl, newObject);
  return response.data;
};

export default {
  getAll,
  create,
};
