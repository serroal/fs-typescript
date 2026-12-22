import axios from "axios";
import type { DiaryEntry } from "../types";

const apiBaseUrl = "/api/diaries";

const getAll = async () => {
  const { data } = await axios.get<DiaryEntry[]>(apiBaseUrl);

  return data;
};

export default {
  getAll,
};
