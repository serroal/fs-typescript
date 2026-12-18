import diagnosisData from "../../data/diagnoses.ts";
import type { Diagnosis } from "../types.ts";

const getDiagnoses = (): Diagnosis[] => {
  return diagnosisData;
};

export default {
  getDiagnoses,
};
