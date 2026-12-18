import express from "express";
import patientService from "../services/patientService.ts";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(patientService.getPatients());
});

router.post("/", (req, res) => {
  /* eslint-disable @typescript-eslint/no-unsafe-assignment */
  const { name, ssn, dateOfBirth, gender, occupation } = req.body;
  const addedEntry = patientService.addPatient({
    name,
    ssn,
    dateOfBirth,
    gender,
    occupation,
  });
  res.json(addedEntry);
});

export default router;
