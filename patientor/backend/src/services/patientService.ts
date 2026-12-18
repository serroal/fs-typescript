import patientData from "../../data/patients.ts";
import type { NonSSNPatient } from "../types.ts";

const getPatients = (): NonSSNPatient[] => {
  return patientData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

export default {
  getPatients,
};
